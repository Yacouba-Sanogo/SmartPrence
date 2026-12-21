/** Catégories de personnel suivies par l'université (enum TypePersonnel du backend). */
export type TypePersonnel = 'ENSEIGNANT' | 'ADMINISTRATIF' | 'TECHNIQUE' | 'SECURITE';

export const TYPES_PERSONNEL: readonly TypePersonnel[] = [
  'ENSEIGNANT',
  'ADMINISTRATIF',
  'TECHNIQUE',
  'SECURITE',
];

const LIBELLES_TYPE: Record<TypePersonnel, string> = {
  ENSEIGNANT: 'Enseignant',
  ADMINISTRATIF: 'Administratif',
  TECHNIQUE: 'Technique',
  SECURITE: 'Sécurité',
};

export function libelleType(type: TypePersonnel): string {
  return LIBELLES_TYPE[type] ?? type;
}

/**
 * Agent du référentiel.
 *
 * `biometricId` n'est qu'une **référence logique** de correspondance : il ne contient
 * aucune empreinte ni gabarit biométrique.
 */
export interface Personnel {
  id: string;
  matricule: string;
  nom: string;
  prenom: string;
  email: string | null;
  telephone: string | null;
  type: TypePersonnel;
  service: string | null;
  actif: boolean;
  biometricId: string | null;
  /** `true` si l'agent dispose d'une empreinte enrôlée et peut donc pointer. */
  enrole: boolean;
  /** Poste occupé dans l'organigramme. */
  posteId?: number | null;
  posteLibelle?: string | null;
  /** DER de rattachement (enseignants, chefs de DER). */
  departementId?: number | null;
  departementLibelle?: string | null;
  /** Supérieur hiérarchique déduit de l'organigramme par le serveur. */
  superieurId?: string | null;
  superieurNom?: string | null;
  superieurPoste?: string | null;
  /** L'agent dispose d'un accès à l'application. */
  compteOuvert?: boolean;
  emailCompte?: string | null;
}

/** Poste de l'organigramme administratif. */
export interface Poste {
  id: number;
  code: string;
  libelle: string;
  parentId: number | null;
  parentLibelle: string | null;
  /** Profondeur dans l'arbre : 0 pour le sommet. */
  niveau: number;
  /** Un seul titulaire actif (par DER si `parDepartement`). */
  titulaireUnique: boolean;
  /** Le poste exige un DER de rattachement. */
  parDepartement: boolean;
  typePersonnel: TypePersonnel | null;
  ordre: number;
  titulaires: TitulairePoste[];
}

export interface TitulairePoste {
  id: string;
  nomComplet: string;
  matricule: string;
  departementId: number | null;
  departementLibelle: string | null;
}

export interface PosteRequest {
  code: string;
  libelle: string;
  parentId: number | null;
  titulaireUnique: boolean;
  parDepartement: boolean;
  typePersonnel: TypePersonnel | null;
  ordre?: number | null;
}

/** Accès créé pour un agent ; le mot de passe initial n'est montré qu'une fois. */
export interface ComptePersonnel {
  personnelId: string;
  matricule: string;
  nomComplet: string;
  email: string;
  motDePasseInitial: string;
  role: string;
}

/** Département d'enseignement et de recherche. */
export interface Departement {
  id: number;
  code: string;
  libelle: string;
}

export interface PersonnelRequest {
  matricule: string;
  nom: string;
  prenom: string;
  email?: string | null;
  telephone?: string | null;
  type: TypePersonnel;
  service?: string | null;
  posteId?: number | null;
  departementId?: number | null;
  actif?: boolean;
  utilisateurId?: string | null;
}

/** Enrôlement biométrique : associe une référence logique à un agent. */
export interface EnrolementRequest {
  biometricId: string;
  deviceId?: string | null;
}

/** Filtres de la liste du personnel, appliqués côté client sur le référentiel chargé. */
export interface FiltresPersonnel {
  recherche: string;
  type: TypePersonnel | null;
  service: string | null;
  enrolement: 'TOUS' | 'ENROLES' | 'NON_ENROLES';
}

export function filtresPersonnelParDefaut(): FiltresPersonnel {
  return { recherche: '', type: null, service: null, enrolement: 'TOUS' };
}

export function nomComplet(agent: Pick<Personnel, 'nom' | 'prenom'>): string {
  return `${agent.prenom} ${agent.nom}`.trim();
}

export function initialesAgent(agent: Pick<Personnel, 'nom' | 'prenom'>): string {
  return `${agent.prenom?.[0] ?? ''}${agent.nom?.[0] ?? ''}`.toUpperCase();
}
