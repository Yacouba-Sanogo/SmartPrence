package com.smartpresence.dto.request;

import com.smartpresence.constants.TypePersonnel;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/** Création ou modification d'un poste de l'organigramme. */
public record PosteRequest(
        @NotBlank(message = "Le code du poste est obligatoire") @Size(max = 40) String code,
        @NotBlank(message = "Le libellé du poste est obligatoire") @Size(max = 150) String libelle,
        Long parentId,
        boolean titulaireUnique,
        boolean parDepartement,
        TypePersonnel typePersonnel,
        Integer ordre) {
}
