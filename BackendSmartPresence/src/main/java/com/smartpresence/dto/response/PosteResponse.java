package com.smartpresence.dto.response;

import com.smartpresence.constants.TypePersonnel;

import java.util.List;
import java.util.UUID;

/**
 * Poste de l'organigramme, avec ses titulaires actifs.
 *
 * @param niveau profondeur dans l'arbre : 0 pour le sommet
 */
public record PosteResponse(
        Long id,
        String code,
        String libelle,
        Long parentId,
        String parentLibelle,
        int niveau,
        boolean titulaireUnique,
        boolean parDepartement,
        TypePersonnel typePersonnel,
        int ordre,
        List<Titulaire> titulaires) {

    /** Agent actif occupant le poste. */
    public record Titulaire(UUID id, String nomComplet, String matricule,
                            Long departementId, String departementLibelle) {
    }
}
