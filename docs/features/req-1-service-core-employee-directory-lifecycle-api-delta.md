# Feature Delta Specification — `req-1-service-core-employee-directory-lifecycle-api`

- **Working Branch:** `feat/req-1-service-core-employee-directory-lifecycle-api`
- **Base Grounding Branch:** `grounding` (`0a2db765`)
- **Impacted Existing Features:** _None_
- **New Features Added:** 1

## Requirement Objective
Project: employee-core-service (ECS-101)

Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).

Acceptance Criteria:

Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.

Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.

Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal.

## Grounded Context References
Inherited **5** grounded document(s) from parent product knowledge base.