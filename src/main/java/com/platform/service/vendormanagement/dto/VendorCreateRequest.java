package com.platform.service.vendormanagement.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

/**
 * Immutable request record for creating a new {@link com.platform.service.vendormanagement.domain.Vendor}.
 */
public record VendorCreateRequest(
        @NotBlank(message = "vendorCode is required")
        String vendorCode,
        @NotBlank(message = "legalName is required")
        String legalName,
        @NotBlank(message = "status is required")
        String status,
        @NotNull(message = "createdDate is required")
        java.time.LocalDateTime createdDate,
        @NotNull(message = "isActive is required")
        Boolean isActive,
        @DecimalMin(value = "1", message = "rating must be at least 1")
        @DecimalMax(value = "5", message = "rating must not exceed 5")
        Integer rating
) {}