# Overall Product Documentation: Employee Management System

## 1. Executive Product Overview & Technical Baseline
- **Product Slug:** `employee-management-system`
- **Technology Stack:** Java 21 + TypeScript 5.x · Spring Boot 3.4 + React 19 + Vite · PostgreSQL + Spring Data JPA + TanStack Query · Maven + Vite + JUnit 5 / Vitest
- **Repository & Grounding Branch:** `https://github.com/rimmidis1979/test-data.git` (branch `grounding` @ `7b0fb8ef`)
- **Total Grounded Product Features:** 4
- **Requirements Developed via Child Custom Workspaces:** 4

## 2. Living Product Feature Catalog (Baseline + Custom Workspace Additions)
- **REQ-1 (Service): Core Employee Directory & Lifecycle API** (`req-1-service-core-employee-directory-lifecycle-api` · `GROUNDED`) — _REST API_
  roject: employee-core-service (ECS-101)

Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).

Acceptance Criteria:

Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.

Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.

Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal.
- **REQ-2 (Web): Employee Directory & Onboarding Shell** (`req-2-web-employee-directory-onboarding-shell` · `GROUNDED`) — _REST API, Audit & Telemetry_
  Project: employee-portal-web (EPW-201) | Depends On: REQ-1

Requirement: Deliver /login, /employees, and an onboarding drawer using React, TypeScript, TanStack Query, React Hook Form, and Zod, enforcing <RoleGuard>, X-Tenant-ID headers, queryClient.clear() on tenant switch, and a 423 read-only banner when suspended.

Acceptance Criteria:

Given an EMPLOYEE role, When /employees loads without admin privileges, Then mutation buttons are hidden and direct calls to restricted routes render a 403 Access Denied state.

Given a 409 Conflict on duplicate email, When submitting the onboarding drawer, Then display an inline conflict error without losing form input.

Given a tenant switch, When the view updates, Then TanStack Query cache is cleared before fetching the new tenant's directory.
- **REQ-3 Provide delete button capability** (`req-3-provide-delete-button-capability` · `GROUNDED`) — _REST API, Validation_
  Provide delete icon next to employee so it can call service api to delete the employee from database

Target Layer: WEB_UI_LAYER
Which architecture layer should this Requirement Workspace implement? Web Layer — Frontend Web Application (React 19 / TypeScript SPA consuming Backend APIs)
Which REST API endpoints, validation constraints, or UI behaviors should be enforced? (Existing Service endpoints discovered: /api/v1/employees, /api/v1/employees/{id}) Full CRUD operations with input validation & RFC 7807 error handling
- **REQ-7 (Service): Soft-Delete & Retention API (employee-core-service)** (`req-7-service-soft-delete-retention-api-employee-core-service` · `GROUNDED`) — _REST API, Persistence, Audit & Telemetry_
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

## 3. Product Evolution by Requirement (How Each Custom Workspace Evolved the Product)
### Requirement 1 — REQ-1 (Service): Core Employee Directory & Lifecycle API (Custom Workspace `req-1-service-core-employee-directory-lifecycle-api`)
- **Requirement Objective:** roject: employee-core-service (ECS-101)

Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).

Acceptance Criteria:

Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.

Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.

Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal.
- **Delivery Status & Git Lineage:** `COMPLETED` on branch `feat/employee-management-system-req-1-service-core-employee-directory-lifecycle-api` (`e45481ff`)
- **Existing Product Features Enhanced:** **REQ-1 (Service): Core Employee Directory & Lifecycle API** (`req-1-service-core-employee-directory-lifecycle-api`), **REQ-2 (Web): Employee Directory & Onboarding Shell** (`req-2-web-employee-directory-onboarding-shell`)
- **Custom Workspace Deliverables:** `3` documentation artifact(s), `31` committed/code file(s) · Maven Compile `PASSED`, JUnit 5 Tests `10/10`

### Requirement 2 — REQ-2 (Web): Employee Directory & Onboarding Shell (Custom Workspace `req-2-web-employee-directory-onboarding-shell`)
- **Requirement Objective:** Project: employee-portal-web (EPW-201) | Depends On: REQ-1

Requirement: Deliver /login, /employees, and an onboarding drawer using React, TypeScript, TanStack Query, React Hook Form, and Zod, enforcing <RoleGuard>, X-Tenant-ID headers, queryClient.clear() on tenant switch, and a 423 read-only banner when suspended.

Acceptance Criteria:

Given an EMPLOYEE role, When /employees loads without admin privileges, Then mutation buttons are hidden and direct calls to restricted routes render a 403 Access Denied state.

Given a 409 Conflict on duplicate email, When submitting the onboarding drawer, Then display an inline conflict error without losing form input.

Given a tenant switch, When the view updates, Then TanStack Query cache is cleared before fetching the new tenant's directory.
- **Delivery Status & Git Lineage:** `COMPLETED` on branch `feat/employee-management-system-req-2-web-employee-directory-onboarding-shell` (`52d6be30`)
- **Existing Product Features Enhanced:** **REQ-2 (Web): Employee Directory & Onboarding Shell** (`req-2-web-employee-directory-onboarding-shell`), **REQ-1 (Service): Core Employee Directory & Lifecycle API** (`req-1-service-core-employee-directory-lifecycle-api`)
- **Custom Workspace Deliverables:** `3` documentation artifact(s), `34` committed/code file(s) · Maven Compile `PASSED`, JUnit 5 Tests `0/0`

### Requirement 3 — REQ-7 (Service): Soft-Delete & Retention API (employee-core-service) (Custom Workspace `req-7-service-soft-delete-retention-api-employee-core-service`)
- **Requirement Objective:** Project: employee-core-service (ECS-104) | Extends: REQ-1, REQ-3, REQ-5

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
- **Delivery Status & Git Lineage:** `COMPLETED` on branch `feat/employee-management-system-req-7-service-soft-delete-retention-api-employee-core-service` (`206607e7`)
- **New Features Added to Product:** **REQ-7 (Service): Soft-Delete & Retention API (employee-core-service)** (`req-7-service-soft-delete-retention-api-employee-core-service`)
- **Existing Product Features Enhanced:** **REQ-1 (Service): Core Employee Directory & Lifecycle API** (`req-1-service-core-employee-directory-lifecycle-api`), **REQ-2 (Web): Employee Directory & Onboarding Shell** (`req-2-web-employee-directory-onboarding-shell`)
- **Custom Workspace Deliverables:** `3` documentation artifact(s), `31` committed/code file(s) · Maven Compile `PASSED`, JUnit 5 Tests `10/10`

### Requirement 4 — REQ-3 Provide delete button capability (Custom Workspace `req-3-provide-delete-button-capability`)
- **Requirement Objective:** Provide delete icon next to employee so it can call service api to delete the employee from database

Target Layer: WEB_UI_LAYER
Which architecture layer should this Requirement Workspace implement? Web Layer — Frontend Web Application (React 19 / TypeScript SPA consuming Backend APIs)
Which REST API endpoints, validation constraints, or UI behaviors should be enforced? (Existing Service endpoints discovered: /api/v1/employees, /api/v1/employees/{id}) Full CRUD operations with input validation & RFC 7807 error handling
- **Delivery Status & Git Lineage:** `COMPLETED` on branch `feat/employee-management-system-req-3-provide-delete-button-capability` (`pending`)
- **New Features Added to Product:** **REQ-3 Provide delete button capability** (`req-3-provide-delete-button-capability`)
- **Existing Product Features Enhanced:** **REQ-1 (Service): Core Employee Directory & Lifecycle API** (`req-1-service-core-employee-directory-lifecycle-api`), **REQ-7 (Service): Soft-Delete & Retention API (employee-core-service)** (`req-7-service-soft-delete-retention-api-employee-core-service`), **REQ-2 (Web): Employee Directory & Onboarding Shell** (`req-2-web-employee-directory-onboarding-shell`)
- **Custom Workspace Deliverables:** `3` documentation artifact(s), `14` committed/code file(s) · Maven Compile `PASSED`, JUnit 5 Tests `0/0`

