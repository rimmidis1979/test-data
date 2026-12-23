package com.platform.service.employeecore.dto;

import java.math.BigDecimal;

/**
 * Immutable response projection record for {@link com.platform.service.employeecore.domain.Employee}.
 */
public record EmployeeResponse(
        Long id,
        String employeeCode,
        Long tenantId,
        String email,
        java.math.BigDecimal baseSalary,
        String status,
        Boolean isDeleted
) {}