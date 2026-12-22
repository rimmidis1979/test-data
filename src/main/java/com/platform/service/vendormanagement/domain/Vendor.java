package com.platform.service.vendormanagement.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

/**
 * JPA entity representing the {@code Vendor} persistent domain model.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "vendor")
public class Vendor {

    /**
     * Property {@code id}.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Property {@code vendorCode}.
     */
    @Column(name = "vendor_code", nullable = false)
    private String vendorCode;

    /**
     * Property {@code legalName}.
     */
    @Column(name = "legal_name", nullable = false)
    private String legalName;

    /**
     * Property {@code status}.
     */
    @Column(name = "status", nullable = false)
    private String status;

    /**
     * Property {@code createdDate}.
     */
    @Column(name = "created_date", nullable = false)
    private java.time.LocalDateTime createdDate;

    /**
     * Property {@code isActive}.
     */
    @Column(name = "is_active", nullable = false)
    private Boolean isActive;

    /**
     * Property {@code rating}.
     */
    @Column(name = "rating")
    private Integer rating;

}