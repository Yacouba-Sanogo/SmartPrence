package com.smartpresence.entity;

import com.smartpresence.constants.TableNames;
import com.smartpresence.constants.TypePersonnel;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.ForeignKey;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

/**
 * Poste de l'organigramme administratif de l'établissement.
 *
 * <p>Les postes forment un arbre par {@link #parent} : c'est lui qui fixe le supérieur
 * hiérarchique d'un agent. Un poste {@link #titulaireUnique} n'a qu'un titulaire actif
 * (le directeur général, l'agent comptable…). Un poste {@link #parDepartement} exige un
 * DER ; s'il est aussi à titulaire unique, l'unicité vaut <b>par DER</b> (un chef par
 * département), et le supérieur d'un agent est cherché dans son propre DER.</p>
 *
 * <p>L'arbre est amorcé au démarrage puis modifiable par l'administration : la
 * structure réelle d'un établissement change plus souvent que son code.</p>
 */
@Entity
@Table(name = TableNames.POSTES,
        uniqueConstraints = @UniqueConstraint(name = "uk_postes_code",
                columnNames = TableNames.COL_CODE))
@Getter
@Setter
@ToString(exclude = "parent")
@EqualsAndHashCode(onlyExplicitlyIncluded = true, callSuper = false)
public class Poste extends BaseAuditableEntity {

    @EqualsAndHashCode.Include
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @Column(name = TableNames.COL_CODE, nullable = false, length = 40)
    private String code;

    @Column(name = "libelle", nullable = false, length = 150)
    private String libelle;

    /** Poste supérieur ; {@code null} pour le sommet de l'organigramme. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_id", foreignKey = @ForeignKey(name = "fk_postes_parent"))
    private Poste parent;

    @Column(name = "titulaire_unique", nullable = false)
    private boolean titulaireUnique;

    @Column(name = "par_departement", nullable = false)
    private boolean parDepartement;

    /** Catégorie d'agent proposée par défaut au choix de ce poste. */
    @Enumerated(EnumType.STRING)
    @Column(name = "type_personnel", length = 20)
    private TypePersonnel typePersonnel;

    /** Rang d'affichage parmi les postes de même niveau. */
    @Column(name = "ordre", nullable = false)
    private int ordre;
}
