import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { messageErreur } from '../../core/api';
import {
  ComptePersonnel,
  Departement,
  Personnel,
  Poste,
  TYPES_PERSONNEL,
  TypePersonnel,
  initialesAgent,
  libelleType,
  nomComplet,
} from '../../core/models/personnel.model';
import { PersonnelService } from '../../core/services/personnel.service';
import { AuthService } from '../../core/services/auth.service';
import { ModaleComponent } from '../../shared/ui/modale.component';
import { AgentDialogComponent } from './agent-dialog.component';
import { OrganigrammeComponent } from './organigramme.component';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { EtatComponent } from '../../shared/ui/etat.component';
import { IconeComponent } from '../../shared/ui/icone.component';
import {
  EnrolementDialogComponent,
  SujetEnrolement,
} from '../../shared/ui/enrolement-dialog.component';

type FiltreEnrolement = 'TOUS' | 'ENROLES' | 'NON_ENROLES';

/**
 * Référentiel du personnel.
 *
 * La colonne « Empreinte » est le point d'entrée du dispositif : un agent non enrôlé
 * ne peut pas pointer, et son absence de relevé n'aurait alors rien à voir avec son
 * assiduité. D'où le bandeau d'alerte lorsque des agents restent en attente.
 */
@Component({
  selector: 'sp-personnel-liste',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    IconeComponent,
    EtatComponent,
    EnrolementDialogComponent,
    AgentDialogComponent,
    OrganigrammeComponent,
    ModaleComponent,
  ],
  template: `
    <div class="flex flex-col gap-[18px]">
      <div class="flex flex-wrap items-end gap-5">
        <div class="flex min-w-[min(100%,280px)] flex-1 flex-col gap-1.5">
          <h1 class="m-0 text-[25px] font-semibold tracking-tight text-ink">Personnel</h1>
          <p class="m-0 text-[13px] leading-relaxed text-ink-muted">
            Référentiel des agents et état de leur enrôlement biométrique. Un agent non enrôlé ne peut
            pas pointer.
          </p>
        </div>
        <button type="button" class="btn btn-secondaire shrink-0" (click)="charger()" [disabled]="chargement()">
          <sp-icone nom="rafraichir" [taille]="16" [epaisseur]="1.7" />
          Actualiser
        </button>
        <button type="button" class="btn btn-primaire shrink-0" (click)="ouvrirAgent(null)">
          <sp-icone nom="plus" [taille]="16" [epaisseur]="2" />
          Ajouter un agent
        </button>
      </div>

      <div class="flex gap-1 border-b border-line-soft" role="tablist">
        @for (o of onglets; track o.cle) {
          <button
            type="button"
            role="tab"
            class="-mb-px border-b-2 px-3.5 py-2 text-[13px] font-medium transition-colors"
            [class]="onglet() === o.cle ? 'border-royal-600 text-royal-700' : 'border-transparent text-ink-subtle hover:text-ink'"
            [attr.aria-selected]="onglet() === o.cle"
            (click)="onglet.set(o.cle)"
          >
            {{ o.libelle }}
          </button>
        }
      </div>

      @if (onglet() === 'ORGANIGRAMME') {
        <sp-organigramme [postes]="postes()" [modifiable]="estAdmin" (change)="charger()" />
      } @else {

      @if (nonEnroles() > 0 && !chargement()) {
        <div class="flex flex-wrap items-center gap-3.5 rounded-[12px] border border-alerte-line bg-[#FFF9EC] px-4 py-3.5">
          <span class="grid size-8 shrink-0 place-items-center rounded-[9px] bg-alerte-bg text-alerte">
            <sp-icone nom="alerte" [taille]="17" [epaisseur]="1.7" />
          </span>
          <span class="flex min-w-0 flex-1 flex-col gap-0.5">
            <span class="text-[13.5px] font-semibold text-[#6E4806]">
              {{ nonEnroles() }} agent(s) ne sont pas encore enrôlés
            </span>
            <span class="text-xs text-[#8A6420]">
              Tant que leur empreinte n'est pas associée, leurs arrivées ne peuvent pas être relevées
              automatiquement.
            </span>
          </span>
          <button
            type="button"
            class="btn shrink-0 border border-[#E0C489] bg-white !text-[12.5px] font-semibold text-[#6E4806]"
            (click)="filtreEnrolement.set('NON_ENROLES')"
          >
            Voir les agents concernés
          </button>
        </div>
      }

      @if (erreurAction()) {
        <div
          class="flex items-start gap-3 rounded-[12px] border border-danger-line bg-danger-bg px-4 py-3.5"
          role="alert"
        >
          <span class="grid size-8 shrink-0 place-items-center rounded-[9px] bg-white/60 text-danger">
            <sp-icone nom="alerte" [taille]="17" [epaisseur]="1.7" />
          </span>
          <span class="min-w-0 flex-1 text-[13px] leading-relaxed text-danger">{{ erreurAction() }}</span>
          <button
            type="button"
            class="grid size-7 shrink-0 place-items-center rounded-lg text-danger/70 hover:text-danger"
            (click)="erreurAction.set('')"
            aria-label="Masquer"
          >
            <sp-icone nom="fermer" [taille]="15" [epaisseur]="1.9" />
          </button>
        </div>
      }

      <div class="carte flex flex-wrap items-center gap-2.5 px-4 py-3">
        <label class="champ min-w-[210px] flex-1 bg-[#FBFCFE]">
          <sp-icone nom="recherche" [taille]="16" [epaisseur]="1.7" class="text-ink-faint" />
          <input
            type="search"
            class="saisie"
            placeholder="Rechercher un agent, un matricule…"
            [ngModel]="recherche()"
            (ngModelChange)="recherche.set($event)"
            aria-label="Rechercher un agent"
          />
        </label>

        <select
          class="champ text-ink"
          [ngModel]="filtreType()"
          (ngModelChange)="filtreType.set($event)"
          aria-label="Filtrer par catégorie"
        >
          <option [ngValue]="null">Toutes les catégories</option>
          @for (type of types; track type) {
            <option [ngValue]="type">{{ libelleType(type) }}</option>
          }
        </select>

        <select
          class="champ text-ink"
          [ngModel]="filtreService()"
          (ngModelChange)="filtreService.set($event)"
          aria-label="Filtrer par service"
        >
          <option [ngValue]="null">Tous les services</option>
          @for (service of services(); track service) {
            <option [ngValue]="service">{{ service }}</option>
          }
        </select>

        <select
          class="champ text-ink"
          [ngModel]="filtreEnrolement()"
          (ngModelChange)="filtreEnrolement.set($event)"
          aria-label="Filtrer par état d'enrôlement"
        >
          <option value="TOUS">Empreinte : toutes</option>
          <option value="ENROLES">Enrôlés</option>
          <option value="NON_ENROLES">Non enrôlés</option>
        </select>
      </div>

      <section class="carte overflow-hidden">
        @if (chargement()) {
          <sp-etat titre="Chargement du référentiel…" icone="horloge" />
        } @else if (erreur()) {
          <sp-etat
            variante="erreur"
            icone="alerte"
            titre="Impossible de charger le personnel"
            [detail]="erreur()"
            actionLibelle="Réessayer"
            (action)="charger()"
          />
        } @else if (agentsFiltres().length === 0) {
          <sp-etat
            icone="personnel"
            titre="Aucun agent ne correspond"
            detail="Ajustez la recherche ou les filtres pour élargir le résultat."
          />
        } @else {
          <div class="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th class="th !pl-[18px]">Agent</th>
                  <th class="th">Catégorie</th>
                  <th class="th">Poste et supérieur</th>
                  <th class="th">Contact</th>
                  <th class="th">Empreinte</th>
                  <th class="th">État</th>
                  <th class="th !pr-[18px] text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (agent of agentsFiltres(); track agent.id) {
                  <tr class="hover:bg-[#FBFCFE]">
                    <td class="td !pl-[18px]">
                      <div class="flex items-center gap-3">
                        <span
                          class="grid size-8 shrink-0 place-items-center rounded-full bg-line-faint text-[11.5px] font-semibold text-[#4A5470]"
                        >
                          {{ initialesAgent(agent) }}
                        </span>
                        <span class="flex min-w-0 flex-col gap-0.5">
                          <span class="truncate text-[13.5px] font-medium text-ink">
                            {{ nomComplet(agent) }}
                          </span>
                          <span class="num text-[11px] text-ink-faint">{{ agent.matricule }}</span>
                        </span>
                      </div>
                    </td>
                    <td class="td">
                      <span class="badge bg-line-faint font-medium text-[#4A5470]">
                        {{ libelleType(agent.type) }}
                      </span>
                    </td>
                    <td class="td">
                      <span class="flex min-w-0 flex-col gap-0.5">
                        <span class="truncate text-[12.5px] text-[#364057]">
                          {{ agent.posteLibelle || 'Non positionné' }}
                          @if (agent.departementLibelle) {
                            <span class="text-ink-faint">· {{ agent.departementLibelle }}</span>
                          }
                        </span>
                        @if (agent.superieurNom) {
                          <span class="truncate text-[11px] text-ink-faint">
                            Sup. : {{ agent.superieurNom }}
                          </span>
                        } @else if (agent.service) {
                          <span class="truncate text-[11px] text-ink-faint">{{ agent.service }}</span>
                        }
                      </span>
                    </td>
                    <td class="td">
                      <span class="flex flex-col gap-0.5">
                        <span class="truncate text-[12.5px] text-[#364057]">{{ agent.email || '—' }}</span>
                        @if (agent.telephone) {
                          <span class="num text-[11px] text-ink-faint">{{ agent.telephone }}</span>
                        }
                      </span>
                    </td>
                    <td class="td">
                      @if (agent.enrole) {
                        <span class="flex flex-col gap-0.5">
                          <span class="badge self-start bg-succes-bg text-succes">
                            <sp-icone nom="coche" [taille]="12" [epaisseur]="2.2" />
                            Enrôlé
                          </span>
                          <span class="num pl-0.5 text-[10.5px] text-ink-faint">
                            {{ agent.biometricId }}
                          </span>
                        </span>
                      } @else {
                        <span class="badge border border-alerte-line bg-[#FFFBF2] font-medium text-alerte">
                          <sp-icone nom="info" [taille]="12" [epaisseur]="2" />
                          Non enrôlé
                        </span>
                      }
                    </td>
                    <td class="td">
                      <span
                        class="flex items-center gap-1.5 text-[12.5px]"
                        [class]="agent.actif ? 'text-succes' : 'text-ink-faint'"
                      >
                        <span
                          class="size-1.5 rounded-full"
                          [class]="agent.actif ? 'bg-succes' : 'bg-ink-faint'"
                        ></span>
                        {{ agent.actif ? 'Actif' : 'Inactif' }}
                      </span>
                    </td>
                    <td class="td !pr-[18px]">
                      <div class="flex flex-wrap items-center justify-end gap-2">
                        <button
                          type="button"
                          class="btn btn-secondaire !h-[30px] !px-2.5 !text-xs"
                          (click)="ouvrirAgent(agent)"
                          title="Modifier l'agent"
                        >
                          <sp-icone nom="crayon" [taille]="13" [epaisseur]="1.8" />
                        </button>
                        @if (agent.compteOuvert) {
                          <button
                            type="button"
                            class="btn btn-secondaire !h-[30px] !px-3 !text-xs"
                            [title]="agent.emailCompte || ''"
                            (click)="fermerCompte(agent)"
                            [disabled]="actionEnCours() === agent.id"
                          >
                            Fermer l'accès
                          </button>
                        } @else if (agent.actif) {
                          <button
                            type="button"
                            class="btn btn-secondaire !h-[30px] !px-3 !text-xs"
                            (click)="ouvrirCompte(agent)"
                            [disabled]="actionEnCours() === agent.id"
                          >
                            Ouvrir un accès
                          </button>
                        }
                        <button
                          type="button"
                          class="btn btn-secondaire !h-[30px] !px-3 !text-xs"
                          (click)="basculerActivite(agent)"
                          [disabled]="actionEnCours() === agent.id"
                        >
                          {{ agent.actif ? 'Désactiver' : 'Activer' }}
                        </button>
                        @if (!agent.enrole && agent.actif) {
                          <button
                            type="button"
                            class="btn btn-primaire !h-[30px] !px-3 !text-xs"
                            (click)="ouvrirEnrolement(agent)"
                          >
                            <sp-icone nom="empreinte" [taille]="13" [epaisseur]="1.7" />
                            Enrôler
                          </button>
                        } @else if (agent.enrole) {
                          <button
                            type="button"
                            class="btn btn-secondaire !h-[30px] !px-3 !text-xs"
                            (click)="revoquer(agent)"
                            [disabled]="revocationEnCours() === agent.id"
                          >
                            Révoquer
                          </button>
                        }
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

          <footer
            class="flex flex-wrap items-center gap-2 border-t border-line-soft bg-[#FCFDFE] px-[18px] py-3 text-xs text-ink-subtle"
          >
            <span>{{ agentsFiltres().length }} agent(s) sur {{ agents().length }} —</span>
            <span class="font-medium text-succes">{{ enroles() }} enrôlés</span>
            <span>·</span>
            <span class="font-medium text-alerte">{{ nonEnroles() }} en attente</span>
          </footer>
        }
      </section>
      }
    </div>

    @if (agentEnEdition(); as e) {
      <sp-agent-dialog
        [agent]="e.agent"
        [postes]="postes()"
        [departements]="departements()"
        (fermer)="agentEnEdition.set(null)"
        (enregistre)="apresEnregistrement($event)"
      />
    }

    @if (compteCree(); as compte) {
      <sp-modale
        titre="Accès créé"
        sousTitre="Notez le mot de passe : il ne sera plus jamais affiché"
        icone="bouclier"
        variante="succes"
        (fermer)="compteCree.set(null)"
      >
        <div class="flex flex-col gap-3 px-5 py-5 text-[13px] text-ink">
          <p class="m-0">{{ compte.nomComplet }} peut maintenant se connecter.</p>
          <div class="grid grid-cols-[130px_1fr] gap-x-3 gap-y-2 rounded-[10px] border border-line bg-canvas px-4 py-3">
            <span class="text-ink-subtle">Identifiant</span>
            <span class="num font-medium">{{ compte.email }}</span>
            <span class="text-ink-subtle">Mot de passe</span>
            <span class="num font-semibold text-royal-700">{{ compte.motDePasseInitial }}</span>
            <span class="text-ink-subtle">Rôle</span>
            <span>{{ compte.role }}</span>
          </div>
          <p class="m-0 text-[12px] text-ink-subtle">
            Un enseignant se connecte sur l'application mobile ; il pourra changer ce mot de passe depuis son profil.
          </p>
        </div>
        <footer class="flex justify-end border-t border-line-soft bg-[#FCFDFE] px-5 py-3.5">
          <button type="button" class="btn btn-primaire" (click)="compteCree.set(null)">J'ai noté le mot de passe</button>
        </footer>
      </sp-modale>
    }

    @if (agentAEnroler(); as agent) {
      <sp-enrolement-dialog
        [sujet]="sujetEnrolement(agent)"
        prefixe="PER-"
        sousTitre="Associer une empreinte à un agent du référentiel"
        [envoi]="enrolementEnCours()"
        [erreur]="erreurEnrolement()"
        (fermer)="fermerEnrolement()"
        (confirmer)="enroler($event)"
      />
    }
  `,
})
export class PersonnelListeComponent {
  private readonly service = inject(PersonnelService);
  private readonly auth = inject(AuthService);

  /** Seul l'administrateur modifie la structure de l'organigramme. */
  protected readonly estAdmin = this.auth.aUnRole('ADMIN');
  protected readonly onglets = [
    { cle: 'AGENTS' as const, libelle: 'Agents' },
    { cle: 'ORGANIGRAMME' as const, libelle: 'Organigramme' },
  ];
  readonly onglet = signal<'AGENTS' | 'ORGANIGRAMME'>('AGENTS');
  readonly postes = signal<Poste[]>([]);
  readonly departements = signal<Departement[]>([]);
  readonly agentEnEdition = signal<{ agent: Personnel | null } | null>(null);
  readonly compteCree = signal<ComptePersonnel | null>(null);
  readonly actionEnCours = signal<string | null>(null);

  protected readonly nomComplet = nomComplet;
  protected readonly initialesAgent = initialesAgent;
  protected readonly libelleType = libelleType;
  protected readonly types = TYPES_PERSONNEL;

  readonly agents = signal<Personnel[]>([]);
  readonly chargement = signal(false);
  /** Echec de chargement : l'ecran entier bascule en erreur. */
  readonly erreur = signal('');

  /**
   * Echec d'une action ponctuelle. Distinct de {@link erreur} : la liste reste
   * affichee, seul un bandeau signale le refus.
   */
  readonly erreurAction = signal('');
  readonly agentAEnroler = signal<Personnel | null>(null);
  readonly enrolementEnCours = signal(false);
  readonly erreurEnrolement = signal('');
  readonly revocationEnCours = signal<string | null>(null);

  readonly recherche = signal('');
  readonly filtreType = signal<TypePersonnel | null>(null);
  readonly filtreService = signal<string | null>(null);
  readonly filtreEnrolement = signal<FiltreEnrolement>('TOUS');

  readonly enroles = computed(() => this.agents().filter((a) => a.enrole).length);
  readonly nonEnroles = computed(() => this.agents().filter((a) => !a.enrole && a.actif).length);

  readonly services = computed(() =>
    [...new Set(this.agents().map((a) => a.service).filter((s): s is string => !!s))].sort((a, b) =>
      a.localeCompare(b, 'fr'),
    ),
  );

  readonly agentsFiltres = computed(() => {
    const terme = this.recherche().trim().toLowerCase();
    const type = this.filtreType();
    const service = this.filtreService();
    const enrolement = this.filtreEnrolement();

    return this.agents().filter((agent) => {
      if (type && agent.type !== type) return false;
      if (service && agent.service !== service) return false;
      if (enrolement === 'ENROLES' && !agent.enrole) return false;
      if (enrolement === 'NON_ENROLES' && agent.enrole) return false;
      if (!terme) return true;
      return `${agent.prenom} ${agent.nom} ${agent.matricule} ${agent.service ?? ''} ${agent.email ?? ''} ${agent.posteLibelle ?? ''} ${agent.departementLibelle ?? ''}`
        .toLowerCase()
        .includes(terme);
    });
  });

  constructor() {
    this.charger();
  }

  charger(): void {
    this.chargement.set(true);
    this.erreur.set('');
    forkJoin({
      agents: this.service.lister(),
      // L'organigramme et les DER ne doivent pas faire échouer la liste.
      postes: this.service.listerPostes().pipe(catchError(() => of([] as Poste[]))),
      departements: this.service.listerDepartements().pipe(catchError(() => of([] as Departement[]))),
    }).subscribe({
      next: ({ agents, postes, departements }) => {
        this.agents.set(agents ?? []);
        this.postes.set(postes ?? []);
        this.departements.set(departements ?? []);
        this.chargement.set(false);
      },
      error: (erreur: unknown) => {
        this.erreur.set(messageErreur(erreur));
        this.chargement.set(false);
      },
    });
  }

  ouvrirAgent(agent: Personnel | null): void {
    this.agentEnEdition.set({ agent });
  }

  /** Après création ou modification, on recharge : le supérieur d'autres agents a pu changer. */
  apresEnregistrement(_agent: Personnel): void {
    this.agentEnEdition.set(null);
    this.charger();
  }

  ouvrirCompte(agent: Personnel): void {
    if (this.actionEnCours()) return;
    this.actionEnCours.set(agent.id);
    this.erreurAction.set('');
    this.service.ouvrirCompte(agent.id).subscribe({
      next: (compte) => {
        this.actionEnCours.set(null);
        this.compteCree.set(compte);
        this.charger();
      },
      error: (erreur: unknown) => {
        this.erreurAction.set(messageErreur(erreur));
        this.actionEnCours.set(null);
      },
    });
  }

  fermerCompte(agent: Personnel): void {
    if (this.actionEnCours()) return;
    if (!confirm(`Fermer l'accès de ${nomComplet(agent)} ? Ses pointages sont conservés.`)) return;
    this.actionEnCours.set(agent.id);
    this.erreurAction.set('');
    this.service.fermerCompte(agent.id).subscribe({
      next: (misAJour) => {
        this.remplacer(misAJour);
        this.actionEnCours.set(null);
      },
      error: (erreur: unknown) => {
        this.erreurAction.set(messageErreur(erreur));
        this.actionEnCours.set(null);
      },
    });
  }

  basculerActivite(agent: Personnel): void {
    if (this.actionEnCours()) return;
    this.actionEnCours.set(agent.id);
    this.erreurAction.set('');
    this.service.changerActivite(agent.id, !agent.actif).subscribe({
      next: () => {
        this.actionEnCours.set(null);
        this.charger();
      },
      error: (erreur: unknown) => {
        this.erreurAction.set(messageErreur(erreur));
        this.actionEnCours.set(null);
      },
    });
  }

  ouvrirEnrolement(agent: Personnel): void {
    this.agentAEnroler.set(agent);
    this.erreurEnrolement.set('');
  }

  fermerEnrolement(): void {
    this.agentAEnroler.set(null);
    this.erreurEnrolement.set('');
  }

  /** Réduit l'agent à ce que la modale d'enrôlement affiche. */
  protected sujetEnrolement(agent: Personnel): SujetEnrolement {
    return {
      nomComplet: nomComplet(agent),
      matricule: agent.matricule,
      contexte: agent.service,
      initiales: initialesAgent(agent),
    };
  }

  /** L'appel est fait ici : la modale ne connaît aucun référentiel. */
  enroler(biometricId: string): void {
    const agent = this.agentAEnroler();
    if (!agent || this.enrolementEnCours()) return;
    this.enrolementEnCours.set(true);
    this.erreurEnrolement.set('');

    this.service.enroler(agent.id, { biometricId }).subscribe({
      next: (misAJour) => {
        this.remplacer(misAJour);
        this.enrolementEnCours.set(false);
        this.agentAEnroler.set(null);
      },
      error: (erreur: unknown) => {
        this.erreurEnrolement.set(messageErreur(erreur));
        this.enrolementEnCours.set(false);
      },
    });
  }

  revoquer(agent: Personnel): void {
    if (this.revocationEnCours()) return;
    this.revocationEnCours.set(agent.id);
    this.service.revoquerEnrolement(agent.id).subscribe({
      next: (misAJour) => {
        this.remplacer(misAJour);
        this.revocationEnCours.set(null);
      },
      error: (erreur: unknown) => {
        this.erreurAction.set(messageErreur(erreur));
        this.revocationEnCours.set(null);
      },
    });
  }

  private remplacer(agent: Personnel): void {
    this.agents.update((agents) => agents.map((a) => (a.id === agent.id ? agent : a)));
  }
}
