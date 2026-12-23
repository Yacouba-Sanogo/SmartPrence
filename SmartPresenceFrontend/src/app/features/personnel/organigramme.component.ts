import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { messageErreur } from '../../core/api';
import {
  Poste,
  PosteRequest,
  TYPES_PERSONNEL,
  TypePersonnel,
  libelleType,
} from '../../core/models/personnel.model';
import { PersonnelService } from '../../core/services/personnel.service';
import { IconeComponent } from '../../shared/ui/icone.component';
import { ModaleComponent } from '../../shared/ui/modale.component';

interface NoeudPoste {
  poste: Poste;
  enfants: NoeudPoste[];
}

/**
 * Organigramme : l'arbre des postes et leurs titulaires.
 *
 * L'arbre est servi tel que le serveur le connaît ; l'administrateur peut y ajouter un
 * poste subordonné, en renommer ou en déplacer un, et supprimer un poste vacant.
 */
@Component({
  selector: 'sp-organigramme',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, NgTemplateOutlet, IconeComponent, ModaleComponent],
  template: `
    <section class="carte flex flex-col gap-1 px-4 py-4">
      <div class="mb-2 flex flex-wrap items-center gap-3">
        <p class="m-0 flex-1 text-[12.5px] leading-relaxed text-ink-subtle">
          Le supérieur d'un agent est le titulaire du poste parent — dans son propre DER pour un
          enseignant. Un poste vacant est sauté : l'intérim remonte au poste suivant.
        </p>
        @if (modifiable()) {
          <button type="button" class="btn btn-secondaire !h-[32px] !text-xs" (click)="ouvrir(null, null)">
            <sp-icone nom="plus" [taille]="14" [epaisseur]="2" />
            Poste au sommet
          </button>
        }
      </div>

      @if (erreur()) {
        <p class="m-0 mb-2 rounded-[10px] border border-danger-line bg-danger-bg px-3.5 py-2.5 text-[12.5px] text-danger" role="alert">
          {{ erreur() }}
        </p>
      }

      <ng-template #branche let-noeuds>
        @for (noeud of noeuds; track noeud.poste.id) {
          <div class="flex flex-col" [style.padding-left.px]="noeud.poste.niveau === 0 ? 0 : 22">
            <div
              class="group flex flex-wrap items-center gap-2.5 rounded-[10px] border border-line-soft bg-white px-3 py-2.5 hover:border-line"
              [class.border-l-4]="true"
              [class.border-l-royal-600]="noeud.poste.niveau === 0"
            >
              <span class="flex min-w-0 flex-1 flex-col gap-0.5">
                <span class="flex flex-wrap items-center gap-2">
                  <span class="text-[13.5px] font-semibold text-ink">{{ noeud.poste.libelle }}</span>
                  @if (noeud.poste.titulaireUnique) {
                    <span class="badge bg-line-faint text-[10.5px] text-[#4A5470]">
                      {{ noeud.poste.parDepartement ? '1 par DER' : 'Poste unique' }}
                    </span>
                  }
                </span>
                <span class="text-[12px] text-ink-subtle">
                  @if (noeud.poste.titulaires.length === 0) {
                    <span class="text-alerte">Vacant</span>
                  } @else {
                    @for (t of apercu(noeud.poste); track t.id; let dernier = $last) {
                      {{ t.nomComplet }}@if (t.departementLibelle) { ({{ t.departementLibelle }})}@if (!dernier) {, }
                    }
                    @if (noeud.poste.titulaires.length > 4) {
                      et {{ noeud.poste.titulaires.length - 4 }} autre(s)
                    }
                  }
                </span>
              </span>
              @if (modifiable()) {
                <span class="flex items-center gap-1 opacity-70 group-hover:opacity-100">
                  <button type="button" class="btn btn-secondaire !h-[28px] !px-2 !text-[11.5px]" (click)="ouvrir(null, noeud.poste.id)" title="Ajouter un poste subordonné">
                    <sp-icone nom="plus" [taille]="13" [epaisseur]="2" />
                  </button>
                  <button type="button" class="btn btn-secondaire !h-[28px] !px-2 !text-[11.5px]" (click)="ouvrir(noeud.poste, noeud.poste.parentId)" title="Modifier le poste">
                    <sp-icone nom="crayon" [taille]="13" [epaisseur]="1.8" />
                  </button>
                  @if (noeud.enfants.length === 0 && noeud.poste.titulaires.length === 0) {
                    <button type="button" class="btn btn-secondaire !h-[28px] !px-2 !text-[11.5px] text-danger" (click)="supprimer(noeud.poste)" title="Supprimer le poste">
                      <sp-icone nom="fermer" [taille]="13" [epaisseur]="2" />
                    </button>
                  }
                </span>
              }
            </div>
            @if (noeud.enfants.length > 0) {
              <div class="ml-3 mt-1.5 flex flex-col gap-1.5 border-l border-dashed border-line pl-1">
                <ng-container *ngTemplateOutlet="branche; context: { $implicit: noeud.enfants }" />
              </div>
            }
          </div>
        }
      </ng-template>

      <div class="flex flex-col gap-1.5">
        <ng-container *ngTemplateOutlet="branche; context: { $implicit: arbre() }" />
      </div>
    </section>

    @if (edition(); as e) {
      <sp-modale
        [titre]="e.poste ? 'Modifier le poste' : 'Nouveau poste'"
        sousTitre="Le poste parent fixe le supérieur des titulaires"
        icone="personnel"
        (fermer)="edition.set(null)"
      >
        <form (ngSubmit)="enregistrer()">
          <div class="flex flex-col gap-4 px-5 py-5">
            @if (erreurEdition()) {
              <p class="m-0 rounded-[10px] border border-danger-line bg-danger-bg px-3.5 py-2.5 text-[12.5px] text-danger" role="alert">
                {{ erreurEdition() }}
              </p>
            }
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_2fr]">
              <label class="flex flex-col gap-1.5">
                <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">Code</span>
                <span class="champ !h-11">
                  <input name="code" class="saisie num uppercase" required [(ngModel)]="formulaire.code" />
                </span>
              </label>
              <label class="flex flex-col gap-1.5">
                <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">Libellé</span>
                <span class="champ !h-11">
                  <input name="libelle" class="saisie" required [(ngModel)]="formulaire.libelle" />
                </span>
              </label>
            </div>
            <label class="flex flex-col gap-1.5">
              <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">Poste parent</span>
              <span class="champ !h-11">
                <select name="parent" class="saisie bg-transparent" [(ngModel)]="formulaire.parentId">
                  <option [ngValue]="null">Aucun (sommet)</option>
                  @for (p of postes(); track p.id) {
                    @if (p.id !== e.poste?.id) {
                      <option [ngValue]="p.id">{{ p.libelle }}</option>
                    }
                  }
                </select>
              </span>
            </label>
            <label class="flex flex-col gap-1.5">
              <span class="text-[11.5px] font-semibold tracking-wide text-ink-muted">Catégorie proposée</span>
              <span class="champ !h-11">
                <select name="type" class="saisie bg-transparent" [(ngModel)]="formulaire.typePersonnel">
                  <option [ngValue]="null">Aucune</option>
                  @for (t of types; track t) {
                    <option [ngValue]="t">{{ libelleType(t) }}</option>
                  }
                </select>
              </span>
            </label>
            <label class="flex items-center gap-2.5 text-[13px] text-ink">
              <input type="checkbox" name="unique" [(ngModel)]="formulaire.titulaireUnique" />
              Un seul titulaire à la fois
            </label>
            <label class="flex items-center gap-2.5 text-[13px] text-ink">
              <input type="checkbox" name="der" [(ngModel)]="formulaire.parDepartement" />
              Rattaché à un DER (le titulaire choisit son DER ; unicité par DER)
            </label>
          </div>
          <footer class="flex items-center justify-end gap-2.5 border-t border-line-soft bg-[#FCFDFE] px-5 py-3.5">
            <button type="button" class="btn btn-secondaire" (click)="edition.set(null)" [disabled]="envoi()">Annuler</button>
            <button type="submit" class="btn btn-primaire" [disabled]="envoi() || !formulaire.code.trim() || !formulaire.libelle.trim()">
              {{ envoi() ? 'Enregistrement…' : 'Enregistrer' }}
            </button>
          </footer>
        </form>
      </sp-modale>
    }
  `,
})
export class OrganigrammeComponent {
  private readonly service = inject(PersonnelService);

  readonly postes = input.required<Poste[]>();
  /** Seul l'administrateur modifie la structure. */
  readonly modifiable = input(false);
  readonly change = output<void>();

  protected readonly types = TYPES_PERSONNEL;
  protected readonly libelleType = libelleType;

  readonly erreur = signal('');
  readonly erreurEdition = signal('');
  readonly envoi = signal(false);
  readonly edition = signal<{ poste: Poste | null } | null>(null);
  formulaire: PosteRequest = this.vide(null);

  readonly arbre = computed<NoeudPoste[]>(() => {
    const postes = this.postes();
    const ids = new Set(postes.map((p) => p.id));
    const construire = (parent: number | null): NoeudPoste[] =>
      postes
        .filter((p) => (parent === null ? p.parentId === null || !ids.has(p.parentId) : p.parentId === parent))
        .sort((a, b) => a.ordre - b.ordre || a.libelle.localeCompare(b.libelle, 'fr'))
        .map((poste) => ({ poste, enfants: construire(poste.id) }));
    return construire(null);
  });

  protected apercu(poste: Poste) {
    return poste.titulaires.slice(0, 4);
  }

  ouvrir(poste: Poste | null, parentId: number | null): void {
    this.erreurEdition.set('');
    this.formulaire = poste
      ? {
          code: poste.code,
          libelle: poste.libelle,
          parentId: poste.parentId,
          titulaireUnique: poste.titulaireUnique,
          parDepartement: poste.parDepartement,
          typePersonnel: poste.typePersonnel,
          ordre: poste.ordre,
        }
      : this.vide(parentId);
    this.edition.set({ poste });
  }

  enregistrer(): void {
    const e = this.edition();
    if (!e || this.envoi()) return;
    this.envoi.set(true);
    const appel = e.poste
      ? this.service.modifierPoste(e.poste.id, this.formulaire)
      : this.service.creerPoste(this.formulaire);
    appel.subscribe({
      next: () => {
        this.envoi.set(false);
        this.edition.set(null);
        this.change.emit();
      },
      error: (erreur: unknown) => {
        this.erreurEdition.set(messageErreur(erreur));
        this.envoi.set(false);
      },
    });
  }

  supprimer(poste: Poste): void {
    if (!confirm(`Supprimer le poste « ${poste.libelle} » ?`)) return;
    this.erreur.set('');
    this.service.supprimerPoste(poste.id).subscribe({
      next: () => this.change.emit(),
      error: (erreur: unknown) => this.erreur.set(messageErreur(erreur)),
    });
  }

  private vide(parentId: number | null): PosteRequest {
    return {
      code: '',
      libelle: '',
      parentId,
      titulaireUnique: false,
      parDepartement: false,
      typePersonnel: null as TypePersonnel | null,
      ordre: 9,
    };
  }
}
