package com.platform.service.vendormanagement.dto;

import java.time.LocalDateTime;

/**
 * Immutable response projection record for {@link com.platform.service.vendormanagement.domain.Vendor}.
 */
public record VendorResponse(
        Long id,
        String vendorCode,
        String legalName,
        String status,
        java.time.LocalDateTime createdDate,
        Boolean isActive,
        Integer rating
) {}