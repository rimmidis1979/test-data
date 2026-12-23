# Feature: REQ-8 (Web): Delete Action, Confirmation Modal & Error Handling

- **Feature Key:** `req-8-web-delete-action-confirmation-modal-error-handling`
- **Status:** `GROUNDED`
- **Last Updated By Custom Workspace:** `req-8-web-delete-action-confirmation-modal-error-handling` (`feat/employee-management-system-req-8-web-delete-action-confirmation-modal-error-handling` @ `pending`)
- **Capabilities:** REST API, Validation, Audit & Telemetry

## Specification
Project: employee-portal-web (EPW-204) | Extends: REQ-2, REQ-6, Integrates: REQ-7

Requirement: Add a role-guarded Delete action on employee directory rows and profile headers, backed by a confirmation modal (requiring typed confirmation or explicit reason), Idempotency-Key mutation headers, TanStack Query cache invalidation/removal, and explicit 403 / 409 / 423 error handling.

UI & Integration Contract:

<RoleGuard allowedRoles="['TENANT_ADMIN','HR_MANAGER']"/> hides or disables the Delete button for LINE_MANAGER and EMPLOYEE.

Disable Delete when tenant_status === 'SUSPENDED' and render TenantLockBanner on 423 Locked.

Hook useDeleteEmployee() sends DELETE /api/v1/employees/{id} with X-Tenant-ID and crypto.randomUUID() Idempotency-Key, then invalidates ['employees', tenantId] and removes ['employee', tenantId, id].

Include an optional Show archived toggle (includeDeleted=true) for TENANT_ADMIN / HR_MANAGER with an Archived badge and read-only audit access.

Acceptance Criteria:

Given an HR_MANAGER on /employees, When clicking Delete on an employee row, Then open a confirmation modal explaining that the record will be archived (soft-deleted) with audit history preserved.

Given the user confirms deletion, When DELETE /api/v1/employees/{id} succeeds, Then remove the row from the active directory list, invalidate TanStack Query caches, and show a toast confirmation.

Given the backend returns 409 Conflict (ACTIVE_PAYROLL_OR_SHIFT_LOCK), When the mutation settles, Then display the blocker reason inside the modal without removing the employee from the list.

Given a 403 Forbidden or 423 Locked response, When handled by the interceptor/UI, Then surface the Access Denied boundary or read-only lock banner with zero stale data leakage.

## Latest Requirement Delta (`req-8-web-delete-action-confirmation-modal-error-handling`)
Project: employee-portal-web (EPW-204) | Extends: REQ-2, REQ-6, Integrates: REQ-7

Requirement: Add a role-guarded Delete action on employee directory rows and profile headers, backed by a confirmation modal (requiring typed confirmation or explicit reason), Idempotency-Key mutation headers, TanStack Query cache invalidation/removal, and explicit 403 / 409 / 423 error handling.

UI & Integration Contract:

<RoleGuard allowedRoles="['TENANT_ADMIN','HR_MANAGER']"/> hides or disables the Delete button for LINE_MANAGER and EMPLOYEE.

Disable Delete when tenant_status === 'SUSPENDED' and render TenantLockBanner on 423 Locked.

Hook useDeleteEmployee() sends DELETE /api/v1/employees/{id} with X-Tenant-ID and crypto.randomUUID() Idempotency-Key, then invalidates ['employees', tenantId] and removes ['employee', tenantId, id].

Include an optional Show archived toggle (includeDeleted=true) for TENANT_ADMIN / HR_MANAGER with an Archived badge and read-only audit access.

Acceptance Criteria:

Given an HR_MANAGER on /employees, When clicking Delete on an employee row, Then open a confirmation modal explaining that the record will be archived (soft-deleted) with audit history preserved.

Given the user confirms deletion, When DELETE /api/v1/employees/{id} succeeds, Then remove the row from the active directory list, invalidate TanStack Query caches, and show a toast confirmation.

Given the backend returns 409 Conflict (ACTIVE_PAYROLL_OR_SHIFT_LOCK), When the mutation settles, Then display the blocker reason inside the modal without removing the employee from the list.

Given a 403 Forbidden or 423 Locked response, When handled by the interceptor/UI, Then surface the Access Denied boundary or read-only lock banner with zero stale data leakage.
