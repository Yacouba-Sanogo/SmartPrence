package com.smartpresence.dto.request;

import com.smartpresence.constants.TypePersonnel;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

/** Création ou modification d'un agent du référentiel. */
@Getter
@Setter
public class PersonnelRequest {

    @NotBlank(message = "Le matricule est obligatoire")
    @Size(max = 50)
    private String matricule;

    @NotBlank(message = "Le nom est obligatoire")
    @Size(max = 100)
    private String nom;

    @NotBlank(message = "Le prénom est obligatoire")
    @Size(max = 100)
    private String prenom;

    @Email(message = "Format d'email invalide")
    @Size(max = 150)
    private String email;

    @Size(max = 20)
    private String telephone;

    @NotNull(message = "La catégorie est obligatoire")
    private TypePersonnel type;

    @Size(max = 120)
    private String service;

    /** Poste occupé dans l'organigramme ; facultatif. */
    private Long posteId;

    /** DER de rattachement ; exigé des enseignants et des postes « par département ». */
    private Long departementId;

    private UUID utilisateurId;

    private Boolean actif;
}
