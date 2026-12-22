package com.platform.service.vendormanagement.dto;

import com.platform.service.vendormanagement.domain.Vendor;
import java.util.Objects;

/**
 * Manual static mapper utility for {@link Vendor}.
 */
public final class VendorMapper {

    private VendorMapper() {
        // Utility class
    }

    public static VendorResponse toResponse(Vendor entity) {
        if (entity == null) {
            return null;
        }
        return new VendorResponse(
                entity.getId(),
                entity.getVendorCode(),
                entity.getLegalName(),
                entity.getStatus(),
                entity.getCreatedDate(),
                entity.getIsActive(),
                entity.getRating()
        );
    }

    public static Vendor toEntity(VendorCreateRequest request) {
        if (request == null) {
            return null;
        }
        Vendor entity = new Vendor();
        entity.setVendorCode(request.vendorCode());
        entity.setLegalName(request.legalName());
        entity.setStatus(request.status());
        entity.setCreatedDate(request.createdDate());
        entity.setIsActive(request.isActive());
        entity.setRating(request.rating());
        return entity;
    }

    public static void updateEntityFromRequest(VendorUpdateRequest request, Vendor entity) {
        if (request == null || entity == null) {
            return;
        }
        if (request.vendorCode() != null) {
            entity.setVendorCode(request.vendorCode());
        }
        if (request.legalName() != null) {
            entity.setLegalName(request.legalName());
        }
        if (request.status() != null) {
            entity.setStatus(request.status());
        }
        if (request.createdDate() != null) {
            entity.setCreatedDate(request.createdDate());
        }
        if (request.isActive() != null) {
            entity.setIsActive(request.isActive());
        }
        if (request.rating() != null) {
            entity.setRating(request.rating());
        }
    }
}