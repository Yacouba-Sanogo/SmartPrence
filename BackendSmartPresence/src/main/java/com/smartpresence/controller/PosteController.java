package com.smartpresence.controller;

import com.smartpresence.dto.request.PosteRequest;
import com.smartpresence.dto.response.ApiResponse;
import com.smartpresence.dto.response.PosteResponse;
import com.smartpresence.service.OrganigrammeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** Postes de l'organigramme administratif et leurs titulaires. */
@RestController
@RequestMapping("/postes")
@RequiredArgsConstructor
@Tag(name = "Organigramme", description = "Postes de l'organigramme administratif")
public class PosteController {

    private final OrganigrammeService organigrammeService;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'RH', 'RESPONSABLE_SCOLARITE', 'SUPERVISEUR')")
    @Operation(summary = "Lister les postes avec leurs titulaires")
    public ResponseEntity<ApiResponse<List<PosteResponse>>> lister() {
        return ResponseEntity.ok(ApiResponse.success(organigrammeService.lister()));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Créer un poste")
    public ResponseEntity<ApiResponse<PosteResponse>> creer(@Valid @RequestBody PosteRequest requete) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(organigrammeService.creer(requete), "Poste créé"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Modifier un poste")
    public ResponseEntity<ApiResponse<PosteResponse>> modifier(
            @PathVariable Long id, @Valid @RequestBody PosteRequest requete) {
        return ResponseEntity.ok(ApiResponse.success(organigrammeService.modifier(id, requete), "Poste modifié"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Supprimer un poste vacant et sans subordonné")
    public ResponseEntity<ApiResponse<Void>> supprimer(@PathVariable Long id) {
        organigrammeService.supprimer(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Poste supprimé"));
    }
}
