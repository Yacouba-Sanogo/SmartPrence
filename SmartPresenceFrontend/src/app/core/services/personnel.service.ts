import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API, extraireDonnees } from '../api';
import { ApiResponse } from '../models/api.model';
import {
  ComptePersonnel,
  Departement,
  EnrolementRequest,
  Personnel,
  PersonnelRequest,
  Poste,
  PosteRequest,
  TypePersonnel,
} from '../models/personnel.model';

/** Référentiel du personnel et enrôlement biométrique. */
@Injectable({ providedIn: 'root' })
export class PersonnelService {
  private readonly http = inject(HttpClient);
  private readonly base = `${API}/personnels`;

  lister(options: { type?: TypePersonnel | null; actifsSeul?: boolean } = {}): Observable<Personnel[]> {
    let params = new HttpParams();
    if (options.type) params = params.set('type', options.type);
    if (options.actifsSeul) params = params.set('actifsSeul', 'true');
    return extraireDonnees(this.http.get<ApiResponse<Personnel[]>>(this.base, { params }));
  }

  consulter(id: string): Observable<Personnel> {
    return extraireDonnees(this.http.get<ApiResponse<Personnel>>(`${this.base}/${id}`));
  }

  creer(agent: PersonnelRequest): Observable<Personnel> {
    return extraireDonnees(this.http.post<ApiResponse<Personnel>>(this.base, agent));
  }

  modifier(id: string, agent: PersonnelRequest): Observable<Personnel> {
    return extraireDonnees(this.http.put<ApiResponse<Personnel>>(`${this.base}/${id}`, agent));
  }

  changerActivite(id: string, actif: boolean): Observable<Personnel> {
    const params = new HttpParams().set('value', String(actif));
    return extraireDonnees(
      this.http.patch<ApiResponse<Personnel>>(`${this.base}/${id}/actif`, null, { params }),
    );
  }

  /**
   * Associe la référence logique de l'empreinte à un agent.
   * Aucune donnée biométrique ne transite : seule la référence est transmise.
   */
  enroler(id: string, demande: EnrolementRequest): Observable<Personnel> {
    return extraireDonnees(
      this.http.post<ApiResponse<Personnel>>(`${this.base}/${id}/enrolement`, demande),
    );
  }

  /** Crée l'accès de l'agent ; le mot de passe initial n'est renvoyé qu'ici. */
  ouvrirCompte(id: string): Observable<ComptePersonnel> {
    return extraireDonnees(
      this.http.post<ApiResponse<ComptePersonnel>>(`${this.base}/${id}/compte`, null),
    );
  }

  fermerCompte(id: string): Observable<Personnel> {
    return extraireDonnees(this.http.delete<ApiResponse<Personnel>>(`${this.base}/${id}/compte`));
  }

  // ---- Organigramme ----

  listerPostes(): Observable<Poste[]> {
    return extraireDonnees(this.http.get<ApiResponse<Poste[]>>(`${API}/postes`));
  }

  creerPoste(poste: PosteRequest): Observable<Poste> {
    return extraireDonnees(this.http.post<ApiResponse<Poste>>(`${API}/postes`, poste));
  }

  modifierPoste(id: number, poste: PosteRequest): Observable<Poste> {
    return extraireDonnees(this.http.put<ApiResponse<Poste>>(`${API}/postes/${id}`, poste));
  }

  supprimerPoste(id: number): Observable<void> {
    return extraireDonnees(this.http.delete<ApiResponse<void>>(`${API}/postes/${id}`));
  }

  /** DER de l'établissement (lecture publique). */
  listerDepartements(): Observable<Departement[]> {
    return extraireDonnees(
      this.http.get<ApiResponse<Departement[]>>(`${API}/referentiel/departements`),
    );
  }

  revoquerEnrolement(id: string): Observable<Personnel> {
    return extraireDonnees(
      this.http.delete<ApiResponse<Personnel>>(`${this.base}/${id}/enrolement`),
    );
  }
}
