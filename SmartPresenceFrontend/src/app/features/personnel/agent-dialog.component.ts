import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { messageErreur } from '../../core/api';
import {
  Departement,
  Personnel,
  PersonnelRequest,
  Poste,
  TYPES_PERSONNEL,
  TypePersonnel,
  libelleType,
} from '../../core/models/personnel.model';
import { PersonnelService } from '../../core/services/personnel.service';
import { IconeComponent } from '../../shared/ui/icone.component';
import { ModaleComponent } from '../../shared/ui/modale.component';

/**
 * Création ou modification d'un agent.
 *
 * Le poste place l'agent dans l'organigramme et fixe son supérieur : le serveur refuse
 * un second titulaire sur un poste unique (un seul directeur général, un chef par DER).
 * Le DER est exigé ici des enseignants, et de tout poste rattaché aux DER.
 */
@Component({
  selector: 'sp-agent-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, ModaleComponent, IconeComponent],
  template: `
    <sp-modale
      [titre]="agent() ? 'Modifier l\\'agent' : 'Ajouter un agent'"
      sousTitre="Le poste fixe la place de l'agent dans l'organigramme"
      icone="personnel"
      (fermer)="fermer.emit()"
    >
      <form (ngSubmit)="enregistrer()">
        <div class="flex max-h-[64vh] flex-col gap-4 overflow-y-auto px-5 py-5">
          @if (erreur()) {
            <p
              class="m-0 flex items-start gap-2.5 rounded-[10px] border border-danger-line bg-danger-bg px-3.5 py-3 text-[12.5px] leading-relaxed text-danger"
              role="alert"
            >
              <sp-icone nom="alerte" [taille]="16" [epaisseur]="1.7" class="mt-px" />
              {{ erreur() }}
            </p>
          }

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label class="flex flex-col gap-1.5">
              <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">Prénom</span>
              <span class="champ !h-11">
                <input name="prenom" class="saisie" required [ngModel]="prenom()" (ngModelChange)="prenom.set($event)" />
              </span>
            </label>
            <label class="flex flex-col gap-1.5">
              <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">Nom</span>
              <span class="champ !h-11">
                <input name="nom" class="saisie" required [ngModel]="nom()" (ngModelChange)="nom.set($event)" />
              </span>
            </label>
          </div>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label class="flex flex-col gap-1.5">
              <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">Matricule</span>
              <span class="champ !h-11">
                <input
                  name="matricule"
                  class="saisie num uppercase"
                  placeholder="PER-0001"
                  required
                  [ngModel]="matricule()"
                  (ngModelChange)="matricule.set($event)"
                />
              </span>
            </label>
            <label class="flex flex-col gap-1.5">
              <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">Catégorie</span>
              <span class="champ !h-11">
                <select name="type" class="saisie bg-transparent" [ngModel]="type()" (ngModelChange)="type.set($event)">
                  @for (t of types; track t) {
                    <option [ngValue]="t">{{ libelleType(t) }}</option>
                  }
                </select>
              </span>
            </label>
          </div>

          <label class="flex flex-col gap-1.5">
            <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">Poste dans l'organigramme</span>
            <span class="champ !h-11">
              <select name="poste" class="saisie bg-transparent" [ngModel]="posteId()" (ngModelChange)="choisirPoste($event)">
                <option [ngValue]="null">Non positionné</option>
                @for (p of postesOrdonnes(); track p.id) {
                  <option [ngValue]="p.id">{{ indentation(p) }}{{ p.libelle }}{{ occupation(p) }}</option>
                }
              </select>
            </span>
            @if (posteChoisi(); as p) {
              <span class="text-[11px] text-ink-faint">
                @if (p.parentLibelle) {
                  Rattaché à : {{ p.parentLibelle }}.
                }
                @if (p.titulaireUnique) {
                  {{ p.parDepartement ? 'Un seul titulaire par DER.' : 'Un seul titulaire.' }}
                }
              </span>
            }
          </label>

          <label class="flex flex-col gap-1.5">
            <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">
              DER de rattachement
              @if (derExige()) {
                <span class="text-danger">*</span>
              }
            </span>
            <span class="champ !h-11">
              <select
                name="departement"
                class="saisie bg-transparent"
                [ngModel]="departementId()"
                (ngModelChange)="departementId.set($event)"
              >
                <option [ngValue]="null">{{ derExige() ? 'Choisir un DER…' : 'Aucun' }}</option>
                @for (d of departements(); track d.id) {
                  <option [ngValue]="d.id">{{ d.libelle }}</option>
                }
              </select>
            </span>
            @if (derExige() && departementId() === null) {
              <span class="text-[11px] text-alerte">Un enseignant ou un chef de DER doit être rattaché à un DER.</span>
            }
          </label>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label class="flex flex-col gap-1.5">
              <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">Email</span>
              <span class="champ !h-11">
                <input
                  type="email"
                  name="email"
                  class="saisie"
                  placeholder="prenom.nom@enetp.ml"
                  [ngModel]="email()"
                  (ngModelChange)="email.set($event)"
                />
              </span>
              <span class="text-[11px] text-ink-faint">Il servira d'identifiant de connexion.</span>
            </label>
            <label class="flex flex-col gap-1.5">
              <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">Téléphone</span>
              <span class="champ !h-11">
                <input name="telephone" class="saisie num" [ngModel]="telephone()" (ngModelChange)="telephone.set($event)" />
              </span>
            </label>
          </div>

          <label class="flex flex-col gap-1.5">
            <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">Service (facultatif)</span>
            <span class="champ !h-11">
              <input
                name="service"
                class="saisie"
                placeholder="Scolarité, Comptabilité…"
                [ngModel]="service()"
                (ngModelChange)="service.set($event)"
              />
            </span>
          </label>
        </div>

        <footer class="flex items-center justify-end gap-2.5 border-t border-line-soft bg-[#FCFDFE] px-5 py-3.5">
          <button type="button" class="btn btn-secondaire" (click)="fermer.emit()" [disabled]="envoi()">Annuler</button>
          <button type="submit" class="btn btn-primaire" [disabled]="!valide() || envoi()">
            {{ envoi() ? 'Enregistrement…' : agent() ? 'Enregistrer' : "Ajouter l'agent" }}
          </button>
        </footer>
      </form>
    </sp-modale>
  `,
})
export class AgentDialogComponent implements OnInit {
  private readonly service$ = inject(PersonnelService);

  /** Agent à modifier, `null` pour une création. */
  readonly agent = input<Personnel | null>(null);
  readonly postes = input.required<Poste[]>();
  readonly departements = input.required<Departement[]>();

  readonly fermer = output<void>();
  readonly enregistre = output<Personnel>();

  protected readonly types = TYPES_PERSONNEL;
  protected readonly libelleType = libelleType;

  readonly prenom = signal('');
  readonly nom = signal('');
  readonly matricule = signal('');
  readonly type = signal<TypePersonnel>('ENSEIGNANT');
  readonly posteId = signal<number | null>(null);
  readonly departementId = signal<number | null>(null);
  readonly email = signal('');
  readonly telephone = signal('');
  readonly service = signal('');
  readonly envoi = signal(false);
  readonly erreur = signal('');

  readonly posteChoisi = computed(() => this.postes().find((p) => p.id === this.posteId()) ?? null);

  readonly derExige = computed(
    () => this.type() === 'ENSEIGNANT' || this.posteChoisi()?.parDepartement === true,
  );

  readonly valide = computed(
    () =>
      this.prenom().trim() !== '' &&
      this.nom().trim() !== '' &&
      this.matricule().trim() !== '' &&
      (!this.derExige() || this.departementId() !== null),
  );

  /** Postes rangés en profondeur d'abord, pour que la liste se lise comme l'arbre. */
  readonly postesOrdonnes = computed(() => {
    const postes = this.postes();
    const enfants = new Map<number | null, Poste[]>();
    for (const p of postes) {
      const cle = postes.some((x) => x.id === p.parentId) ? p.parentId : null;
      enfants.set(cle, [...(enfants.get(cle) ?? []), p]);
    }
    const resultat: Poste[] = [];
    const parcourir = (parent: number | null) => {
      const liste = [...(enfants.get(parent) ?? [])].sort(
        (a, b) => a.ordre - b.ordre || a.libelle.localeCompare(b.libelle, 'fr'),
      );
      for (const p of liste) {
        resultat.push(p);
        parcourir(p.id);
      }
    };
    parcourir(null);
    return resultat;
  });

  ngOnInit(): void {
    const agent = this.agent();
    if (!agent) return;
    this.prenom.set(agent.prenom);
    this.nom.set(agent.nom);
    this.matricule.set(agent.matricule);
    this.type.set(agent.type);
    this.posteId.set(agent.posteId ?? null);
    this.departementId.set(agent.departementId ?? null);
    this.email.set(agent.email ?? '');
    this.telephone.set(agent.telephone ?? '');
    this.service.set(agent.service ?? '');
  }

  protected indentation(poste: Poste): string {
    return '\u00A0\u00A0\u00A0'.repeat(poste.niveau) + (poste.niveau > 0 ? '└ ' : '');
  }

  /** Signale un poste unique déjà pris, sans empêcher de le choisir pour son titulaire. */
  protected occupation(poste: Poste): string {
    if (!poste.titulaireUnique || poste.parDepartement) return '';
    const autres = poste.titulaires.filter((t) => t.id !== this.agent()?.id);
    return autres.length > 0 ? ` — occupé (${autres[0].nomComplet})` : '';
  }

  /** Le poste propose sa catégorie habituelle, que l'administrateur peut corriger. */
  choisirPoste(id: number | null): void {
    this.posteId.set(id);
    const poste = this.postes().find((p) => p.id === id);
    if (poste?.typePersonnel) this.type.set(poste.typePersonnel);
  }

  enregistrer(): void {
    if (!this.valide() || this.envoi()) return;
    this.envoi.set(true);
    this.erreur.set('');

    const requete: PersonnelRequest = {
      matricule: this.matricule().trim().toUpperCase(),
      nom: this.nom().trim(),
      prenom: this.prenom().trim(),
      email: this.email().trim() || null,
      telephone: this.telephone().trim() || null,
      type: this.type(),
      service: this.service().trim() || null,
      posteId: this.posteId(),
      departementId: this.departementId(),
    };
    const agent = this.agent();
    const appel = agent ? this.service$.modifier(agent.id, requete) : this.service$.creer(requete);
    appel.subscribe({
      next: (enregistre) => {
        this.envoi.set(false);
        this.enregistre.emit(enregistre);
      },
      error: (erreur: unknown) => {
        this.erreur.set(messageErreur(erreur));
        this.envoi.set(false);
      },
    });
  }
}
