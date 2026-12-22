package com.platform.service.vendormanagement.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * JPA entity representing the {@code PurchaseOrder} persistent domain model.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "purchase_order")
public class PurchaseOrder {

    /**
     * Property {@code id}.
     */
    @Id
    private UUID id;

    /**
     * Property {@code orderNumber}.
     */
    @Column(name = "order_number", nullable = false)
    private String orderNumber;

    /**
     * Property {@code totalAmount}.
     */
    @Column(name = "total_amount", nullable = false)
    private BigDecimal totalAmount;

    /**
     * Property {@code status}.
     */
    @Column(name = "status", nullable = false)
    private String status;

}