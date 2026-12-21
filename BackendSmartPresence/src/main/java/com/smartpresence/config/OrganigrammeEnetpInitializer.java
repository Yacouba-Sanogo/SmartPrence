package com.smartpresence.config;

import com.smartpresence.constants.TypePersonnel;
import com.smartpresence.entity.Poste;
import com.smartpresence.repository.PosteRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Amorce l'organigramme administratif par défaut de l'ENETP.
 *
 * <p>Modèle d'un établissement public d'enseignement supérieur malien : une direction
 * générale, un secrétariat général pour les services d'appui, une agence comptable, et la
 * direction des études qui coiffe les DER et la scolarité. Il est à confronter à
 * l'organigramme officiel : l'administration peut en modifier chaque poste.</p>
 *
 * <p>Idempotent : un poste n'est créé que si son code est absent ; ce que
 * l'administration a renommé ou déplacé n'est jamais écrasé.</p>
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class OrganigrammeEnetpInitializer implements CommandLineRunner {

    private final PosteRepository posteRepository;

    @Override
    @Transactional
    public void run(String... args) {
        Poste dg = poste("DG", "Directeur général", null, true, false, TypePersonnel.ADMINISTRATIF, 1);

        Poste dga = poste("DGA", "Directeur général adjoint", dg, true, false, TypePersonnel.ADMINISTRATIF, 1);
        Poste sg = poste("SG", "Secrétaire général", dg, true, false, TypePersonnel.ADMINISTRATIF, 2);
        poste("AC", "Agent comptable", dg, true, false, TypePersonnel.ADMINISTRATIF, 3);
        poste("SECRETARIAT-DG", "Secrétaire de direction", dg, false, false, TypePersonnel.ADMINISTRATIF, 4);

        // Direction des études : la pédagogie et la scolarité.
        Poste de = poste("DE", "Directeur des études", dga, true, false, TypePersonnel.ADMINISTRATIF, 1);
        Poste chefDer = poste("CHEF-DER", "Chef de DER", de, true, true, TypePersonnel.ENSEIGNANT, 1);
        poste("ENSEIGNANT", "Enseignant", chefDer, false, true, TypePersonnel.ENSEIGNANT, 1);
        Poste scolarite = poste("CHEF-SCOLARITE", "Chef du service de la scolarité et des examens",
                de, true, false, TypePersonnel.ADMINISTRATIF, 2);
        poste("AGENT-SCOLARITE", "Agent de scolarité", scolarite, false, false, TypePersonnel.ADMINISTRATIF, 1);
        poste("BIBLIOTHECAIRE", "Responsable de la bibliothèque", de, true, false, TypePersonnel.ADMINISTRATIF, 3);

        // Secrétariat général : les services d'appui.
        Poste rh = poste("CHEF-RH", "Chef du service des ressources humaines",
                sg, true, false, TypePersonnel.ADMINISTRATIF, 1);
        poste("AGENT-RH", "Agent des ressources humaines", rh, false, false, TypePersonnel.ADMINISTRATIF, 1);
        poste("CHEF-INFORMATIQUE", "Chef du service informatique", sg, true, false, TypePersonnel.TECHNIQUE, 2);
        Poste moyens = poste("CHEF-MOYENS-GENERAUX", "Chef du service des moyens généraux",
                sg, true, false, TypePersonnel.TECHNIQUE, 3);
        poste("AGENT-TECHNIQUE", "Agent technique", moyens, false, false, TypePersonnel.TECHNIQUE, 1);
        poste("AGENT-SECURITE", "Agent de sécurité", moyens, false, false, TypePersonnel.SECURITE, 2);
        poste("COURRIER", "Agent du courrier", sg, false, false, TypePersonnel.ADMINISTRATIF, 4);
    }

    private Poste poste(String code, String libelle, Poste parent, boolean unique,
                        boolean parDepartement, TypePersonnel type, int ordre) {
        return posteRepository.findByCode(code).orElseGet(() -> {
            Poste p = new Poste();
            p.setCode(code);
            p.setLibelle(libelle);
            p.setParent(parent);
            p.setTitulaireUnique(unique);
            p.setParDepartement(parDepartement);
            p.setTypePersonnel(type);
            p.setOrdre(ordre);
            log.info("Organigramme ENETP : poste {} ajouté", code);
            return posteRepository.save(p);
        });
    }
}
