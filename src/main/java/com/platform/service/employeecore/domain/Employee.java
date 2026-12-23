package com.platform.service.employeecore.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * JPA entity representing the {@code Employee} persistent domain model.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "employee")
public class Employee {

    /**
     * Property {@code id}.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Property {@code employeeCode}.
     */
    @Column(name = "employee_code", nullable = false)
    private String employeeCode;

    /**
     * Property {@code tenantId}.
     */
    @Column(name = "tenant_id", nullable = false)
    private Long tenantId;

    /**
     * Property {@code email}.
     */
    @Column(name = "email", nullable = false)
    private String email;

    /**
     * Property {@code baseSalary}.
     */
    @Column(name = "base_salary", nullable = false)
    private java.math.BigDecimal baseSalary;

    /**
     * Property {@code status}.
     */
    @Column(name = "status", nullable = false)
    private String status;

    /**
     * Property {@code isDeleted}.
     */
    @Column(name = "is_deleted", nullable = false)
    private Boolean isDeleted;

}