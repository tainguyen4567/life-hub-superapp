package com.lifehub.financial_service.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.HashSet;
import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnore;

/**
 * Entity representing a system user within the SuperApp financial ecosystem.
 */
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @JsonIgnore
    @Column(nullable = false)
    private String password; // Encrypted password (e.g., BCrypt)

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @Column(name = "phone_number", unique = true, length = 15)
    private String phoneNumber; // Used for OTP verification and contact

    @Column(name = "full_name", length = 100)
    private String fullName;

    @Column(name = "avatar_url")
    private String avatarUrl;

    @Column(name = "id_card_number", unique = true, length = 20)
    private String idCardNumber; // National Identity Card / Citizen ID for eKYC

    @Builder.Default
    @Column(name = "is_kyc_verified", nullable = false)
    private Boolean isKycVerified = false; // Indicates if the user has completed eKYC verification

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private UserStatus status = UserStatus.ACTIVE; // Account status: ACTIVE, INACTIVE, LOCKED, PENDING_VERIFICATION

    /**
     * User roles for access control. Defaults to "ROLE_USER".
     */
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "user_roles", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "role")
    @Builder.Default
    private Set<String> roles = new HashSet<>(Collections.singletonList("ROLE_USER"));

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt; // Timestamp when the user record was created

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt; // Timestamp when the user record was last updated

    /**
     * Enumeration for user account lifecycle statuses.
     */
    public enum UserStatus {
        ACTIVE,
        INACTIVE,
        LOCKED,
        PENDING_VERIFICATION
    }
}