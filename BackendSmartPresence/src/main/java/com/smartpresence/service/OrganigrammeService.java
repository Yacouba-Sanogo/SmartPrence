package com.smartpresence.service;

import com.smartpresence.dto.request.PosteRequest;
import com.smartpresence.dto.response.PosteResponse;
import com.smartpresence.entity.Departement;
import com.smartpresence.entity.Personnel;
import com.smartpresence.entity.Poste;
import com.smartpresence.exception.BusinessException;
import com.smartpresence.exception.ResourceNotFoundException;
import com.smartpresence.repository.PersonnelRepository;
import com.smartpresence.repository.PosteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

/**
 * Organigramme administratif : postes, règles d'occupation et supérieur hiérarchique.
 *
 * <p>Trois règles, toutes vérifiées à l'affectation d'un agent :</p>
 * <ul>
 *   <li>un poste à titulaire unique n'a qu'un titulaire actif — par DER s'il est
 *       « par département » (un chef par DER) ;</li>
 *   <li>un poste « par département » exige un DER ;</li>
 *   <li>le supérieur d'un agent est le titulaire du poste parent, cherché dans le même
 *       DER quand ce poste parent est lui-même rattaché aux DER.</li>
 * </ul>
 */
@Service
@RequiredArgsConstructor
public class OrganigrammeService {

    private final PosteRepository posteRepository;
    private final PersonnelRepository personnelRepository;

    @Transactional(readOnly = true)
    public List<PosteResponse> lister() {
        return posteRepository.findAllByOrderByOrdreAscLibelleAsc().stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public PosteResponse creer(PosteRequest requete) {
        String code = normaliserCode(requete.code());
        if (posteRepository.existsByCode(code)) {
            throw new BusinessException("Un poste existe déjà avec le code " + code, HttpStatus.CONFLICT);
        }
        Poste poste = new Poste();
        appliquer(poste, requete, code);
        return toResponse(posteRepository.save(poste));
    }

    @Transactional
    public PosteResponse modifier(Long id, PosteRequest requete) {
        Poste poste = getPoste(id);
        String code = normaliserCode(requete.code());
        if (!poste.getCode().equals(code) && posteRepository.existsByCode(code)) {
            throw new BusinessException("Un poste existe déjà avec le code " + code, HttpStatus.CONFLICT);
        }
        appliquer(poste, requete, code);
        return toResponse(posteRepository.save(poste));
    }

    @Transactional
    public void supprimer(Long id) {
        Poste poste = getPoste(id);
        if (posteRepository.existsByParentId(id)) {
            throw new BusinessException(
                    "Ce poste a des postes subordonnés : rattachez-les ailleurs d'abord", HttpStatus.CONFLICT);
        }
        if (personnelRepository.existsByPosteId(id)) {
            throw new BusinessException(
                    "Des agents occupent ce poste : affectez-les à un autre poste d'abord", HttpStatus.CONFLICT);
        }
        posteRepository.delete(poste);
    }

    /**
     * Vérifie qu'un agent peut occuper ce poste dans ce DER.
     *
     * @param agentId l'agent affecté, exclu du décompte des titulaires ({@code null} à la création)
     */
    @Transactional(readOnly = true)
    public void verifierAffectation(Poste poste, Departement departement, java.util.UUID agentId) {
        if (poste == null) {
            return;
        }
        if (poste.isParDepartement() && departement == null) {
            throw new BusinessException(
                    "Le poste « " + poste.getLibelle() + " » exige un DER de rattachement",
                    HttpStatus.BAD_REQUEST);
        }
        if (!poste.isTitulaireUnique()) {
            return;
        }
        List<Personnel> titulaires = poste.isParDepartement()
                ? personnelRepository.findByPosteIdAndDepartementIdAndActifTrue(poste.getId(), departement.getId())
                : personnelRepository.findByPosteIdAndActifTrue(poste.getId());
        titulaires.stream()
                .filter(t -> !t.getId().equals(agentId))
                .findFirst()
                .ifPresent(t -> {
                    String lieu = poste.isParDepartement() ? " pour le " + departement.getLibelle() : "";
                    throw new BusinessException(
                            "Le poste « " + poste.getLibelle() + " »" + lieu + " est déjà occupé par "
                                    + t.getPrenom() + " " + t.getNom()
                                    + ". Libérez-le avant d'y affecter un autre agent.",
                            HttpStatus.CONFLICT);
                });
    }

    /**
     * Supérieur hiérarchique d'un agent : le titulaire actif du premier poste
     * ascendant occupé. On remonte l'arbre quand un poste intermédiaire est vacant,
     * comme le fait l'intérim dans la réalité.
     */
    @Transactional(readOnly = true)
    public Optional<Personnel> superieur(Personnel agent) {
        Poste courant = agent.getPoste() != null ? agent.getPoste().getParent() : null;
        int garde = 0;
        while (courant != null && garde++ < 32) {
            List<Personnel> titulaires;
            if (courant.isParDepartement()) {
                if (agent.getDepartement() == null) {
                    courant = courant.getParent();
                    continue;
                }
                titulaires = personnelRepository.findByPosteIdAndDepartementIdAndActifTrue(
                        courant.getId(), agent.getDepartement().getId());
            } else {
                titulaires = personnelRepository.findByPosteIdAndActifTrue(courant.getId());
            }
            Optional<Personnel> titulaire = titulaires.stream()
                    .filter(t -> !t.getId().equals(agent.getId()))
                    .min(Comparator.comparing(Personnel::getNom));
            if (titulaire.isPresent()) {
                return titulaire;
            }
            courant = courant.getParent();
        }
        return Optional.empty();
    }

    @Transactional(readOnly = true)
    public Poste getPoste(Long id) {
        return posteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Poste", "id", id));
    }

    private void appliquer(Poste poste, PosteRequest requete, String code) {
        poste.setCode(code);
        poste.setLibelle(requete.libelle().trim());
        poste.setTitulaireUnique(requete.titulaireUnique());
        poste.setParDepartement(requete.parDepartement());
        poste.setTypePersonnel(requete.typePersonnel());
        poste.setOrdre(requete.ordre() != null ? requete.ordre() : 0);

        Poste parent = requete.parentId() != null ? getPoste(requete.parentId()) : null;
        // Un poste ne peut pas dépendre de lui-même, ni d'un de ses subordonnés.
        for (Poste p = parent; p != null; p = p.getParent()) {
            if (poste.getId() != null && poste.getId().equals(p.getId())) {
                throw new BusinessException(
                        "Un poste ne peut pas être rattaché à lui-même ni à l'un de ses subordonnés",
                        HttpStatus.BAD_REQUEST);
            }
        }
        poste.setParent(parent);
    }

    private PosteResponse toResponse(Poste poste) {
        int niveau = 0;
        for (Poste p = poste.getParent(); p != null && niveau < 32; p = p.getParent()) {
            niveau++;
        }
        List<PosteResponse.Titulaire> titulaires = personnelRepository
                .findByPosteIdAndActifTrue(poste.getId()).stream()
                .sorted(Comparator.comparing(Personnel::getNom).thenComparing(Personnel::getPrenom))
                .map(t -> new PosteResponse.Titulaire(
                        t.getId(),
                        t.getPrenom() + " " + t.getNom(),
                        t.getMatricule(),
                        t.getDepartement() != null ? t.getDepartement().getId() : null,
                        t.getDepartement() != null ? t.getDepartement().getLibelle() : null))
                .toList();
        return new PosteResponse(
                poste.getId(),
                poste.getCode(),
                poste.getLibelle(),
                poste.getParent() != null ? poste.getParent().getId() : null,
                poste.getParent() != null ? poste.getParent().getLibelle() : null,
                niveau,
                poste.isTitulaireUnique(),
                poste.isParDepartement(),
                poste.getTypePersonnel(),
                poste.getOrdre(),
                titulaires);
    }

    private static String normaliserCode(String code) {
        return code.trim().toUpperCase().replace(' ', '-');
    }
}
