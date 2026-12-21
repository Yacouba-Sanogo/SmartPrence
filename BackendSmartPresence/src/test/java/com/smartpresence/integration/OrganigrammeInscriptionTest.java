package com.smartpresence.integration;

import com.fasterxml.jackson.databind.JsonNode;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MvcResult;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Intégration — organigramme du personnel, inscription sans numéro CENOU et niveau
 * des promotions.
 *
 * <p>Ce qui se vérifie ici ne se voit pas à la compilation : que l'unicité d'un poste
 * tienne <b>par DER</b> pour un chef de département, que le supérieur hiérarchique se
 * déduise de l'arbre réel, et qu'un réglage administratif fasse vraiment disparaître
 * une exigence de l'inscription publique.</p>
 */
@DisplayName("Intégration — organigramme et inscription configurable")
class OrganigrammeInscriptionTest extends IntegrationTestBase {

    /** Le réglage CENOU est partagé par toute la base de test : on le remet toujours. */
    @AfterEach
    void retablirCenou() throws Exception {
        reglerCenou(true);
    }

    @Test
    @DisplayName("l'organigramme ENETP est amorcé et lisible par l'administration")
    void organigrammeAmorce() throws Exception {
        JsonNode postes = donnees(mockMvc.perform(avecJeton(get("/postes"), jetonAdmin))
                .andExpect(status().isOk()).andReturn());

        assertThat(poste(postes, "DG").get("niveau").asInt()).isZero();
        assertThat(poste(postes, "CHEF-DER").get("parDepartement").asBoolean()).isTrue();
        assertThat(poste(postes, "ENSEIGNANT").get("parentLibelle").asText()).isEqualTo("Chef de DER");
    }

    @Test
    @DisplayName("un poste rattaché aux DER est refusé sans DER")
    void posteDeDerSansDerRefuse() throws Exception {
        JsonNode postes = donnees(mockMvc.perform(avecJeton(get("/postes"), jetonAdmin))
                .andExpect(status().isOk()).andReturn());
        long chefDer = poste(postes, "CHEF-DER").get("id").asLong();
        mockMvc.perform(avecJeton(post("/personnels"), jetonAdmin)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agent("ORG-SANS-DER", "Traore", "ENSEIGNANT", chefDer, null)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("un chef par DER, et l'enseignant a pour supérieur le chef de son DER")
    void unChefParDerEtSuperieurDeduit() throws Exception {
        JsonNode postes = donnees(mockMvc.perform(avecJeton(get("/postes"), jetonAdmin))
                .andExpect(status().isOk()).andReturn());
        long chefDer = poste(postes, "CHEF-DER").get("id").asLong();
        long derA = departement("DER-CG");
        long derB = departement("DER-BC");

        String chefA = creerAgent("ORG-CHEF-A", "Diarra", "ENSEIGNANT", chefDer, derA);

        // Second chef dans le même DER : refusé…
        mockMvc.perform(avecJeton(post("/personnels"), jetonAdmin)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agent("ORG-CHEF-A2", "Konate", "ENSEIGNANT", chefDer, derA)))
                .andExpect(status().isConflict());
        // …mais accepté dans un autre DER.
        creerAgent("ORG-CHEF-B", "Sangare", "ENSEIGNANT", chefDer, derB);

        // Enseignant sans poste précisé : il reçoit le poste « Enseignant » de son DER.
        MvcResult enseignant = mockMvc.perform(avecJeton(post("/personnels"), jetonAdmin)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agent("ORG-ENS-A", "Coulibaly", "ENSEIGNANT", null, derA)))
                .andExpect(status().isCreated()).andReturn();
        JsonNode reponse = donnees(enseignant);
        assertThat(reponse.get("posteLibelle").asText()).isEqualTo("Enseignant");
        assertThat(reponse.get("superieurId").asText())
                .as("le supérieur est le chef de SON DER, pas celui de l'autre")
                .isEqualTo(chefA);
        assertThat(reponse.get("compteOuvert").asBoolean()).isFalse();
    }

    @Test
    @DisplayName("le directeur général est unique et devient le supérieur de son adjoint")
    void directeurUniqueEtSuperieur() throws Exception {
        JsonNode postes = donnees(mockMvc.perform(avecJeton(get("/postes"), jetonAdmin))
                .andExpect(status().isOk()).andReturn());
        long dg = poste(postes, "DG").get("id").asLong();
        long dga = poste(postes, "DGA").get("id").asLong();

        String directeur = creerAgent("ORG-DG", "Maiga", "ADMINISTRATIF", dg, null);
        mockMvc.perform(avecJeton(post("/personnels"), jetonAdmin)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agent("ORG-DG-BIS", "Toure", "ADMINISTRATIF", dg, null)))
                .andExpect(status().isConflict());

        MvcResult adjoint = mockMvc.perform(avecJeton(post("/personnels"), jetonAdmin)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agent("ORG-DGA", "Cisse", "ADMINISTRATIF", dga, null)))
                .andExpect(status().isCreated()).andReturn();
        assertThat(donnees(adjoint).get("superieurId").asText()).isEqualTo(directeur);
    }

    @Test
    @DisplayName("CENOU désactivé : le champ n'est plus exigé, l'email devient l'identifiant")
    void inscriptionSansCenou() throws Exception {
        long classeId = classeAvecNiveau();

        reglerCenou(false);
        JsonNode configuration = donnees(mockMvc.perform(get("/inscription/configuration"))
                .andExpect(status().isOk()).andReturn());
        assertThat(configuration.get("numeroCenouActif").asBoolean()).isFalse();
        assertThat(configuration.get("emailObligatoire").asBoolean()).isTrue();

        // Sans email : refusé, il n'y aurait pas d'identifiant de connexion.
        mockMvc.perform(post("/inscription").contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"nom":"Sow","prenom":"Fanta","classeId":%d,"motDePasse":"MotDePasse2026"}
                                """.formatted(classeId)))
                .andExpect(status().isBadRequest());

        String email = "sans-cenou-" + UUID.randomUUID().toString().substring(0, 8) + "@exemple.ml";
        MvcResult inscription = mockMvc.perform(post("/inscription").contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"nom":"Sow","prenom":"Fanta","email":"%s","classeId":%d,
                                 "motDePasse":"MotDePasse2026"}
                                """.formatted(email, classeId)))
                .andExpect(status().isCreated()).andReturn();
        assertThat(donnees(inscription).get("matricule").asText()).startsWith("ETU-");

        String jeton = seConnecter(email, "MotDePasse2026");
        mockMvc.perform(avecJeton(get("/moi/profil"), jeton)).andExpect(status().isOk());
    }

    @Test
    @DisplayName("CENOU activé : un formulaire sans numéro est refusé")
    void cenouActifExigeLeNumero() throws Exception {
        long classeId = classeAvecNiveau();
        reglerCenou(true);
        assertThat(donnees(mockMvc.perform(get("/inscription/configuration"))
                .andExpect(status().isOk()).andReturn()).get("numeroCenouActif").asBoolean()).isTrue();

        mockMvc.perform(post("/inscription").contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"nom":"Sow","prenom":"Awa","email":"awa.sow@exemple.ml","classeId":%d,
                                 "motDePasse":"MotDePasse2026"}
                                """.formatted(classeId)))
                .andExpect(status().isBadRequest());
    }

    // ------------------------------------------------------------------
    // Utilitaires
    // ------------------------------------------------------------------

    private void reglerCenou(boolean actif) throws Exception {
        mockMvc.perform(avecJeton(put("/parametres"), jetonAdmin)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"inscriptionCenouActive\":" + actif + "}"))
                .andExpect(status().isOk());
    }

    private static JsonNode poste(JsonNode postes, String code) {
        for (JsonNode p : postes) {
            if (code.equals(p.get("code").asText())) {
                return p;
            }
        }
        throw new AssertionError("Poste absent de l'organigramme : " + code);
    }

    private long departement(String code) throws Exception {
        JsonNode ders = donnees(mockMvc.perform(get("/referentiel/departements"))
                .andExpect(status().isOk()).andReturn());
        for (JsonNode d : ders) {
            if (code.equals(d.get("code").asText())) {
                return d.get("id").asLong();
            }
        }
        throw new AssertionError("DER absent : " + code);
    }

    private static String agent(String matricule, String nom, String type, Long posteId, Long derId) {
        return """
                {"matricule":"%s","nom":"%s","prenom":"Test","type":"%s","posteId":%s,"departementId":%s}
                """.formatted(matricule, nom, type, posteId, derId);
    }

    private String creerAgent(String matricule, String nom, String type, Long posteId, Long derId)
            throws Exception {
        MvcResult resultat = mockMvc.perform(avecJeton(post("/personnels"), jetonAdmin)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(agent(matricule, nom, type, posteId, derId)))
                .andExpect(status().isCreated()).andReturn();
        return donnees(resultat).get("id").asText();
    }

    /** Une promotion porte désormais son niveau ; la classe en hérite. */
    private long classeAvecNiveau() throws Exception {
        String suffixe = UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        MvcResult promotion = mockMvc.perform(avecJeton(post("/promotions"), jetonAdmin)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"code":"PR-%s","libelle":"Licence 1 essai","anneeAcademique":2026,
                                 "niveau":"Licence 1"}
                                """.formatted(suffixe)))
                .andExpect(status().isCreated()).andReturn();
        assertThat(donnees(promotion).get("niveau").asText()).isEqualTo("Licence 1");

        MvcResult classe = mockMvc.perform(avecJeton(post("/classes"), jetonAdmin)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"code":"CL-%s","libelle":"Classe essai","promotionId":%d}
                                """.formatted(suffixe, donnees(promotion).get("id").asLong())))
                .andExpect(status().isCreated()).andReturn();
        return donnees(classe).get("id").asLong();
    }
}
