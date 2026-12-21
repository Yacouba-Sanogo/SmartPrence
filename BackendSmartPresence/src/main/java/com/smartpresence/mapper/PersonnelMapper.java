package com.smartpresence.mapper;

import com.smartpresence.dto.response.PersonnelResponse;
import com.smartpresence.entity.Personnel;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingConstants;

import java.util.List;
import java.util.Set;

/**
 * Conversion des agents. Le supérieur hiérarchique n'est pas une propriété de l'entité :
 * {@code PersonnelServiceImpl} le complète d'après l'organigramme.
 */
@Mapper(componentModel = MappingConstants.ComponentModel.SPRING)
public interface PersonnelMapper {

    @Mapping(target = "posteId", source = "poste.id")
    @Mapping(target = "posteLibelle", source = "poste.libelle")
    @Mapping(target = "departementId", source = "departement.id")
    @Mapping(target = "departementLibelle", source = "departement.libelle")
    @Mapping(target = "compteOuvert", expression = "java(entity.getUtilisateur() != null)")
    @Mapping(target = "emailCompte", source = "utilisateur.email")
    @Mapping(target = "superieurId", ignore = true)
    @Mapping(target = "superieurNom", ignore = true)
    @Mapping(target = "superieurPoste", ignore = true)
    PersonnelResponse toResponse(Personnel entity);

    List<PersonnelResponse> toResponseList(List<Personnel> entities);

    Set<PersonnelResponse> toResponseSet(Set<Personnel> entities);
}
