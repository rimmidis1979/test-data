package com.platform.service.employeecore.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

/**
 * Immutable request record for creating a new {@link com.platform.service.employeecore.domain.Employee}.
 */
public record EmployeeCreateRequest(
        @NotBlank(message = "employeeCode is required")
        String employeeCode,
        @NotNull(message = "tenantId is required")
        Long tenantId,
        @NotBlank(message = "email is required")
        String email,
        @NotNull(message = "baseSalary is required")
        @DecimalMin(value = "0.00", message = "baseSalary must be at least 0.00")
        @DecimalMax(value = "999999999999.99", message = "baseSalary must not exceed 999999999999.99")
        java.math.BigDecimal baseSalary,
        @NotBlank(message = "status is required")
        String status,
        @NotNull(message = "isDeleted is required")
        Boolean isDeleted
) {}