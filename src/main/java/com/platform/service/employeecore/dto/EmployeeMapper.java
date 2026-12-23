package com.platform.service.employeecore.dto;

import com.platform.service.employeecore.domain.Employee;
import java.util.Objects;

/**
 * Manual static mapper utility for {@link Employee}.
 */
public final class EmployeeMapper {

    private EmployeeMapper() {
        // Utility class
    }

    public static EmployeeResponse toResponse(Employee entity) {
        if (entity == null) {
            return null;
        }
        return new EmployeeResponse(
                entity.getId(),
                entity.getEmployeeCode(),
                entity.getTenantId(),
                entity.getEmail(),
                entity.getBaseSalary(),
                entity.getStatus(),
                entity.getIsDeleted()
        );
    }

    public static Employee toEntity(EmployeeCreateRequest request) {
        if (request == null) {
            return null;
        }
        Employee entity = new Employee();
        entity.setEmployeeCode(request.employeeCode());
        entity.setTenantId(request.tenantId());
        entity.setEmail(request.email());
        entity.setBaseSalary(request.baseSalary());
        entity.setStatus(request.status());
        entity.setIsDeleted(request.isDeleted());
        return entity;
    }

    public static void updateEntityFromRequest(EmployeeUpdateRequest request, Employee entity) {
        if (request == null || entity == null) {
            return;
        }
        if (request.employeeCode() != null) {
            entity.setEmployeeCode(request.employeeCode());
        }
        if (request.tenantId() != null) {
            entity.setTenantId(request.tenantId());
        }
        if (request.email() != null) {
            entity.setEmail(request.email());
        }
        if (request.baseSalary() != null) {
            entity.setBaseSalary(request.baseSalary());
        }
        if (request.status() != null) {
            entity.setStatus(request.status());
        }
        if (request.isDeleted() != null) {
            entity.setIsDeleted(request.isDeleted());
        }
    }
}