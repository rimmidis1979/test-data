package com.platform.service.vendormanagement.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

/**
 * Immutable request record for creating a new {@link com.platform.service.vendormanagement.domain.PurchaseOrder}.
 */
public record PurchaseOrderCreateRequest(
        @NotBlank(message = "orderNumber is required")
        String orderNumber,
        @NotNull(message = "totalAmount is required")
        @DecimalMin(value = "0.0", inclusive = false, message = "totalAmount must be positive")
        BigDecimal totalAmount,
        @NotBlank(message = "status is required")
        String status
) {}