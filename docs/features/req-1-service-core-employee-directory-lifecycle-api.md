# Feature: REQ-1 (Service): Core Employee Directory & Lifecycle API

- **Feature Key:** `req-1-service-core-employee-directory-lifecycle-api`
- **Status:** `GROUNDED`
- **Last Updated By Custom Workspace:** `req-7-service-soft-delete-retention-api-employee-core-service` (`feat/employee-management-system-req-7-service-soft-delete-retention-api-employee-core-service` @ `pending`)
- **Capabilities:** REST API

## Specification
roject: employee-core-service (ECS-101)

Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).

Acceptance Criteria:

Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.

Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.

Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal.

## Latest Requirement Delta (`req-7-service-soft-delete-retention-api-employee-core-service`)
Project: employee-core-service (ECS-104) | Extends: REQ-1, REQ-3, REQ-5

Requirement: Add tenant-scoped DELETE /api/v1/employees/{id} (and optional DELETE /api/v1/employees/{id}/documents/{docId}) that performs a controlled soft-delete (status = 'ARCHIVED', is_deleted = TRUE, deleted_at = TIMESTAMPTZ, deleted_by = UUID) rather than a physical SQL DELETE, records an immutable JSONB audit entry, and cascades safe detachment from active reporting assignments.

API & Security Contract:

Require X-Tenant-ID matching the JWT tenant_id claim and @PreAuthorize("hasAnyRole('PLATFORM_SUPER_ADMIN','TENANT_ADMIN','HR_MANAGER')").

Return 423 Locked (TENANT_SUSPENDED) when the tenant is suspended; return 404 Not Found if the record does not exist in the caller's tenant; return 409 Conflict (ACTIVE_PAYROLL_OR_SHIFT_LOCK) if the employee is referenced by an open/locked payroll run or active shift assignment.

Enforce Idempotency-Key header support so duplicate delete retries return 200 OK or 204 No Content without creating duplicate audit entries.

Keep employee_audit_logs append-only (database trigger still blocks UPDATE/DELETE on audit rows).

Acceptance Criteria:

Given an existing ACTIVE or PENDING_VERIFICATION employee in Tenant A with no locked payroll items, When HR_MANAGER calls DELETE /api/v1/employees/{id} with X-Tenant-ID and Idempotency-Key, Then set is_deleted = TRUE, deleted_at = NOW(), deleted_by = actor_id, append a DELETE JSONB diff to employee_audit_logs, and return 200 OK (or 204 No Content).

Given a soft-deleted employee, When GET /api/v1/employees or GET /api/v1/employees/{id} is called without includeDeleted=true, Then exclude the record; GET /api/v1/employees/{id}/audit-logs still returns the historical record.

Given a Tenant A token with X-Tenant-ID set to Tenant B, When DELETE /api/v1/employees/{tenantBId} is called, Then return 403 Forbidden with zero state change.

Given a SUSPENDED tenant, When DELETE /api/v1/employees/{id} is called, Then return 423 Locked (TENANT_SUSPENDED).

Given a duplicate retry with the same Idempotency-Key, When called again, Then return the original outcome without duplicating employee_audit_logs entries.
