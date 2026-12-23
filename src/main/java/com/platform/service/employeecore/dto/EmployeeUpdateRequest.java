package com.platform.service.employeecore.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

/**
 * Immutable request record for updating an existing {@link com.platform.service.employeecore.domain.Employee}.
 */
public record EmployeeUpdateRequest(
        Long id,
        String employeeCode,
        Long tenantId,
        String email,
        @DecimalMin(value = "0.00", message = "baseSalary must be at least 0.00")
        @DecimalMax(value = "999999999999.99", message = "baseSalary must not exceed 999999999999.99")
        java.math.BigDecimal baseSalary,
        String status,
        Boolean isDeleted
) {}