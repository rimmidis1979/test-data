package com.platform.service.vendormanagement.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

/**
 * Immutable request record for updating an existing {@link com.platform.service.vendormanagement.domain.Vendor}.
 */
public record VendorUpdateRequest(
        Long id,
        String vendorCode,
        String legalName,
        String status,
        java.time.LocalDateTime createdDate,
        Boolean isActive,
        @DecimalMin(value = "1", message = "rating must be at least 1")
        @DecimalMax(value = "5", message = "rating must not exceed 5")
        Integer rating
) {}