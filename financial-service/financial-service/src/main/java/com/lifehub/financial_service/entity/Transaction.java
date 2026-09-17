package com.lifehub.financial_service.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

// Maps this class to the 'transactiom' table in PostgreSQL
@Entity
@Table(name = "transactions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class Transaction{

    // Primary key auto-incremented by DB
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Transaction title
    @Column(nullable = false)
    private String title;

    // Amount value (max 15 digits, 2 decimal places)
    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal amount;

    // Type: INCOME or EXPENSE
    @Column(nullable = false)
    private String type;

    // Category name (Food, Bills, etc.)
    @Column(nullable = false)
    private String category;

    // Transaction date
    private LocalDate date;

    // Optional note
    private String note;
}