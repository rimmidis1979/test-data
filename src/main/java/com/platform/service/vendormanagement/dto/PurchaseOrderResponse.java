package com.platform.service.vendormanagement.dto;

import java.math.BigDecimal;
import java.util.UUID;

/**
 * Immutable response projection record for {@link com.platform.service.vendormanagement.domain.PurchaseOrder}.
 */
public record PurchaseOrderResponse(
        UUID id,
        String orderNumber,
        BigDecimal totalAmount,
        String status
) {}