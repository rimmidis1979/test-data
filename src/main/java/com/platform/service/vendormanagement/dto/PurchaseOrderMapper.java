package com.platform.service.vendormanagement.dto;

import com.platform.service.vendormanagement.domain.PurchaseOrder;
import java.util.UUID;

/**
 * Manual static mapper utility for {@link PurchaseOrder}.
 */
public final class PurchaseOrderMapper {

    private PurchaseOrderMapper() {
        // Utility class
    }

    public static PurchaseOrderResponse toResponse(PurchaseOrder entity) {
        if (entity == null) {
            return null;
        }
        return new PurchaseOrderResponse(
                entity.getId(),
                entity.getOrderNumber(),
                entity.getTotalAmount(),
                entity.getStatus()
        );
    }

    public static PurchaseOrder toEntity(PurchaseOrderCreateRequest request) {
        if (request == null) {
            return null;
        }
        PurchaseOrder entity = new PurchaseOrder();
        entity.setId(UUID.randomUUID());
        entity.setOrderNumber(request.orderNumber());
        entity.setTotalAmount(request.totalAmount());
        entity.setStatus(request.status());
        return entity;
    }

}