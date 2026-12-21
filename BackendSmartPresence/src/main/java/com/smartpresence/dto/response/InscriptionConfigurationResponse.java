package com.smartpresence.dto.response;

/**
 * Ce que le formulaire d'inscription libre doit demander.
 *
 * @param numeroCenouActif le champ CENOU est affiché et obligatoire
 * @param emailObligatoire l'email est exigé, car il devient l'identifiant de connexion
 */
public record InscriptionConfigurationResponse(boolean numeroCenouActif, boolean emailObligatoire) {
}
