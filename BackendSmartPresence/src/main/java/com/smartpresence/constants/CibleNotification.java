package com.smartpresence.constants;

/**
 * Écran que l'application ouvre quand on touche une notification.
 *
 * <p>Sans cible, la notification se lit seulement : c'est le cas des annonces, dont
 * le message se suffit. Le mobile garde aussi un repli sur le titre pour les
 * notifications créées avant l'ajout de ce champ.</p>
 */
public enum CibleNotification {
    /** Supports de cours de l'étudiant. */
    SUPPORTS,
    /** Notes et réclamations. */
    NOTES,
    /** Bibliothèque : emprunts, rappels, documents déposés. */
    BIBLIOTHEQUE,
    /** Emploi du temps : séance ajoutée, déplacée ou annulée. */
    EMPLOI_DU_TEMPS
}
