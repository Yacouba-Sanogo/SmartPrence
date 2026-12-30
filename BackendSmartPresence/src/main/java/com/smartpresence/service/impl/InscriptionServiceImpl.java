package com.smartpresence.service.impl;

import com.smartpresence.constants.RoleCode;
import com.smartpresence.dto.request.InscriptionEtudiantRequest;
import com.smartpresence.dto.response.ClasseResponse;
import com.smartpresence.dto.response.EtudiantResponse;
import com.smartpresence.dto.response.InscriptionConfigurationResponse;
import com.smartpresence.entity.Classe;
import com.smartpresence.entity.Etudiant;
import com.smartpresence.entity.NumeroCenou;
import com.smartpresence.entity.Role;
import com.smartpresence.entity.Utilisateur;
import com.smartpresence.exception.BusinessException;
import com.smartpresence.exception.ResourceNotFoundException;
import com.smartpresence.mapper.EtudiantMapper;
import com.smartpresence.repository.ClasseRepository;
import com.smartpresence.repository.EtudiantRepository;
import com.smartpresence.repository.NumeroCenouRepository;
import com.smartpresence.repository.ParametreEtablissementRepository;
import com.smartpresence.entity.ParametreEtablissement;
import com.smartpresence.repository.RoleRepository;
import com.smartpresence.repository.UtilisateurRepository;
import com.smartpresence.service.ClasseService;
import com.smartpresence.service.InscriptionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Set;

/**
 * Inscription libre, adossée au référentiel CENOU.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class InscriptionServiceImpl implements InscriptionService {

    private final NumeroCenouRepository numeroCenouRepository;
    private final EtudiantRepository etudiantRepository;
    private final ClasseRepository classeRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final EtudiantMapper etudiantMapper;
    private final ClasseService classeService;
    private final ParametreEtablissementRepository parametreRepository;

    /** Domaine servant à fabriquer une adresse de connexion pour un étudiant sans email. */
    @Value("${app.security.domaine-etudiants:etudiant.smartpresence.local}")
    private String domaineEtudiants;

    @Override
    @Transactional(readOnly = true)
    public List<ClasseResponse> classesOuvertes() {
        return classeService.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public InscriptionConfigurationResponse configuration() {
        boolean cenou = cenouActif();
        return new InscriptionConfigurationResponse(cenou, !cenou);
    }

    /** Le numéro CENOU est demandé tant que l'administration ne l'a pas désactivé. */
    private boolean cenouActif() {
        return parametreRepository.findById(1L)
                .map(ParametreEtablissement::isInscriptionCenouActive)
                .orElse(true);
    }

    @Override
    @Transactional
    public EtudiantResponse inscrire(InscriptionEtudiantRequest request) {
        if (!cenouActif()) {
            return inscrireSansCenou(request);
        }
        if (request.getNumeroCenou() == null || request.getNumeroCenou().isBlank()) {
            throw new BusinessException("Le numéro CENOU est obligatoire", HttpStatus.BAD_REQUEST);
        }
        String numero = NumeroCenouServiceImpl.normaliser(request.getNumeroCenou());

        NumeroCenou reference = numeroCenouRepository.findByNumero(numero)
                .orElseThrow(() -> new BusinessException(
                        "Ce numéro CENOU ne figure pas dans la liste des inscriptions "
                                + "autorisées. Rapprochez-vous de la scolarité.",
                        HttpStatus.FORBIDDEN));

        if (reference.isUtilise()) {
            throw new BusinessException(
                    "Ce numéro CENOU a déjà servi à une inscription", HttpStatus.CONFLICT);
        }
        // Ceinture et bretelles : le référentiel pourrait avoir été vidé puis
        // réalimenté alors que l'étudiant existe toujours.
        if (etudiantRepository.existsByMatriculeIgnoreCase(numero)) {
            throw new BusinessException(
                    "Un étudiant est déjà enregistré sous ce matricule", HttpStatus.CONFLICT);
        }

        Classe classe = classeRetenue(reference, request.getClasseId());
        String identifiant = identifiantDeConnexion(request.getEmail(), numero);

        if (utilisateurRepository.existsByEmail(identifiant)) {
            throw new BusinessException(
                    "Un compte utilise déjà l'adresse " + identifiant, HttpStatus.CONFLICT);
        }

        // L'empreinte n'est pas demandée ici : l'enrôlement est un acte distinct,
        // accompli devant le lecteur, une fois le compte créé.
        Etudiant etudiant = creerEtudiant(request, numero, identifiant, classe);

        reference.setUtilise(true);
        reference.setDateUtilisation(Instant.now());
        numeroCenouRepository.save(reference);

        log.info("Inscription libre : {} {} — CENOU {} — classe {}",
                etudiant.getPrenom(), etudiant.getNom(), numero, classe.getCode());

        return etudiantMapper.toResponse(etudiant);
    }

    /**
     * Inscription quand le numéro CENOU n'est pas demandé : la classe est choisie par
     * l'étudiant (filière, niveau, option), l'email devient l'identifiant de connexion
     * et le matricule est attribué par le système.
     */
    private EtudiantResponse inscrireSansCenou(InscriptionEtudiantRequest request) {
        if (request.getEmail() == null || request.getEmail().isBlank()) {
            throw new BusinessException(
                    "Votre adresse email est obligatoire : elle sert d'identifiant de connexion",
                    HttpStatus.BAD_REQUEST);
        }
        if (request.getClasseId() == null) {
            throw new BusinessException(
                    "Choisissez votre filière, votre niveau et votre classe", HttpStatus.BAD_REQUEST);
        }
        Classe classe = classeRepository.findById(request.getClasseId())
                .orElseThrow(() -> new ResourceNotFoundException("Classe", "id", request.getClasseId()));

        String identifiant = request.getEmail().trim().toLowerCase();
        if (utilisateurRepository.existsByEmail(identifiant)) {
            throw new BusinessException(
                    "Un compte utilise déjà l'adresse " + identifiant, HttpStatus.CONFLICT);
        }
        Etudiant etudiant = creerEtudiant(request, matriculeAttribue(), identifiant, classe);
        log.info("Inscription libre sans CENOU : {} {} — matricule {} — classe {}",
                etudiant.getPrenom(), etudiant.getNom(), etudiant.getMatricule(), classe.getCode());
        return etudiantMapper.toResponse(etudiant);
    }

    private Etudiant creerEtudiant(InscriptionEtudiantRequest request, String matricule,
                                   String identifiant, Classe classe) {
        Role roleEtudiant = roleRepository.findByCode(RoleCode.ETUDIANT.name())
                .orElseThrow(() -> new ResourceNotFoundException("Rôle", "code", RoleCode.ETUDIANT));

        Utilisateur compte = new Utilisateur();
        compte.setEmail(identifiant);
        compte.setMotDePasse(passwordEncoder.encode(request.getMotDePasse()));
        compte.setNom(request.getNom());
        compte.setPrenom(request.getPrenom());
        compte.setActif(true);
        compte.setRoles(Set.of(roleEtudiant));
        compte = utilisateurRepository.save(compte);

        Etudiant etudiant = new Etudiant();
        etudiant.setMatricule(matricule);
        etudiant.setNom(request.getNom());
        etudiant.setPrenom(request.getPrenom());
        etudiant.setEmail(request.getEmail());
        etudiant.setTelephone(request.getTelephone());
        etudiant.setDateNaissance(request.getDateNaissance());
        etudiant.setClasse(classe);
        etudiant.setUtilisateur(compte);
        etudiant.setActif(true);
        return etudiantRepository.save(etudiant);
    }

    /** Matricule « ETU-aaaa-nnnnn », séquentiel dans l'année et vérifié libre. */
    private String matriculeAttribue() {
        String prefixe = "ETU-" + java.time.Year.now() + "-";
        long rang = etudiantRepository.count() + 1;
        for (int essai = 0; essai < 1000; essai++, rang++) {
            String candidat = prefixe + String.format("%05d", rang);
            if (!etudiantRepository.existsByMatriculeIgnoreCase(candidat)) {
                return candidat;
            }
        }
        throw new BusinessException("Impossible d'attribuer un matricule", HttpStatus.CONFLICT);
    }

    /**
     * Départage la classe du référentiel et celle demandée par le candidat.
     *
     * <p>Lorsque l'administration a prévu la classe en important la liste, elle
     * l'emporte : l'affectation ne se négocie pas au moment de l'inscription. Sinon,
     * le choix du candidat fait foi — et il devient obligatoire, un étudiant ne
     * pouvant exister sans classe.</p>
     */
    private Classe classeRetenue(NumeroCenou reference, Long classeDemandee) {
        if (reference.getClasse() != null) {
            return reference.getClasse();
        }
        if (classeDemandee == null) {
            throw new BusinessException(
                    "Choisissez votre classe pour terminer l'inscription", HttpStatus.BAD_REQUEST);
        }
        return classeRepository.findById(classeDemandee)
                .orElseThrow(() -> new ResourceNotFoundException("Classe", "id", classeDemandee));
    }

    /**
     * Identifiant de connexion : l'adresse personnelle si elle existe, sinon une
     * adresse fabriquée à partir du numéro CENOU.
     *
     * <p>Même règle que pour un compte ouvert par l'administration — un étudiant
     * dépourvu d'adresse électronique doit pouvoir se connecter.</p>
     */
    private String identifiantDeConnexion(String email, String numero) {
        if (email != null && !email.isBlank()) {
            return email.trim().toLowerCase();
        }
        return numero.toLowerCase() + "@" + domaineEtudiants;
    }
}
