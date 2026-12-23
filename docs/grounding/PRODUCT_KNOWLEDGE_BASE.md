# Product Knowledge Base: test-data

- **Product Slug:** `test-data`
- **Tech Stack:** `{"database":"PostgreSQL + Spring Data JPA + TanStack Query","language":"Java 21 + TypeScript 5.x","buildTool":"Maven + Vite + JUnit 5 / Vitest","framework":"Spring Boot 3.4 + React 19 + Vite","codeBranch":"product/employee-management-system","codegenWorkspaceId":"bc0cf46f-a825-3c24-8003-3f5cece2b03a","createdDedicatedRepo":false,"codeBaselineInitialized":true,"consolidatedBackendWorkspaceId":"bc0cf46f-a825-3c24-8003-3f5cece2b03a"}`
- **Grounded Features Count:** 1
- **Latest Custom Workspace Sync:** `req-1-service-core-employee-directory-lifecycle-api` (`pending`)

## Grounded Feature Catalog
- **`req-1-service-core-employee-directory-lifecycle-api`** (REQ-1 (Service): Core Employee Directory & Lifecycle API): Project: employee-core-service (ECS-101)

Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).

Acceptance Criteria:

Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.

Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.

Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal.

## Cumulative Requirement Evolution Ledger
- **`req-1-service-core-employee-directory-lifecycle-api`** (branch `feat/test-data-req-1-service-core-employee-directory-lifecycle-api`, commit `pending`, touched features: `req-1-service-core-employee-directory-lifecycle-api`): Project: employee-core-service (ECS-101)

Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).

Acceptance Criteria:

Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.

Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.

Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal.
