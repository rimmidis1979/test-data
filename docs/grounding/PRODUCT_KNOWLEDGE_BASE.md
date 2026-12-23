# Product Knowledge Base: employee-management-system

- **Product Slug:** `employee-management-system`
- **Tech Stack:** `{"database":"PostgreSQL + Spring Data JPA + TanStack Query","language":"Java 21 + TypeScript 5.x","buildTool":"Maven + Vite + JUnit 5 / Vitest","framework":"Spring Boot 3.4 + React 19 + Vite","codeBranch":"product/employee-management-system","frontendAppSlug":"employee-portal-web","frontendLanguage":"TypeScript 5.x","frontendBuildTool":"npm + Vite + Vitest","frontendFramework":"React 19 + Vite + Tailwind CSS","codegenWorkspaceId":"94d6c40c-1faf-3a83-8f34-f3468fedf456","latestCodeCommitSha":"63671c4c50d3a042d992134322df706f299484e8","createdDedicatedRepo":false,"codeBaselineInitialized":true,"frontendCodegenWorkspaceId":"2e6895c5-8269-3ab4-8cfc-2ff03a89b0e6","frontendBaselineInitialized":true,"consolidatedBackendWorkspaceId":"94d6c40c-1faf-3a83-8f34-f3468fedf456"}`
- **Grounded Features Count:** 2
- **Latest Custom Workspace Sync:** `req-2-web-employee-directory-onboarding-shell` (`pending`)

## Grounded Feature Catalog
- **`req-1-service-core-employee-directory-lifecycle-api`** (REQ-1 (Service): Core Employee Directory & Lifecycle API): roject: employee-core-service (ECS-101)

Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).

Acceptance Criteria:

Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.

Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.

Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal.
- **`req-2-web-employee-directory-onboarding-shell`** (REQ-2 (Web): Employee Directory & Onboarding Shell): Project: employee-portal-web (EPW-201) | Depends On: REQ-1

Requirement: Deliver /login, /employees, and an onboarding drawer using React, TypeScript, TanStack Query, React Hook Form, and Zod, enforcing <RoleGuard>, X-Tenant-ID headers, queryClient.clear() on tenant switch, and a 423 read-only banner when suspended.

Acceptance Criteria:

Given an EMPLOYEE role, When /employees loads without admin privileges, Then mutation buttons are hidden and direct calls to restricted routes render a 403 Access Denied state.

Given a 409 Conflict on duplicate email, When submitting the onboarding drawer, Then display an inline conflict error without losing form input.

Given a tenant switch, When the view updates, Then TanStack Query cache is cleared before fetching the new tenant's directory.

## Cumulative Requirement Evolution Ledger
- **`req-1-service-core-employee-directory-lifecycle-api`** (branch `feat/employee-management-system-req-1-service-core-employee-directory-lifecycle-api`, commit `692604d8`, touched features: `req-1-service-core-employee-directory-lifecycle-api`): roject: employee-core-service (ECS-101)

Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).

Acceptance Criteria:

Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.

Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.

Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal.
- **`req-2-web-employee-directory-onboarding-shell`** (branch `feat/employee-management-system-req-2-web-employee-directory-onboarding-shell`, commit `eb454ac8`, touched features: `req-1-service-core-employee-directory-lifecycle-api, req-2-web-employee-directory-onboarding-shell`): Project: employee-portal-web (EPW-201) | Depends On: REQ-1

Requirement: Deliver /login, /employees, and an onboarding drawer using React, TypeScript, TanStack Query, React Hook Form, and Zod, enforcing <RoleGuard>, X-Tenant-ID headers, queryClient.clear() on tenant switch, and a 423 read-only banner when suspended.

Acceptance Criteria:

Given an EMPLOYEE role, When /employees loads without admin privileges, Then mutation buttons are hidden and direct calls to restricted routes render a 403 Access Denied state.

Given a 409 Conflict on duplicate email, When submitting the onboarding drawer, Then display an inline conflict error without losing form input.

Given a tenant switch, When the view updates, Then TanStack Query cache is cleared before fetching the new tenant's directory.
- **`req-1-service-core-employee-directory-lifecycle-api`** (branch `feat/employee-management-system-req-1-service-core-employee-directory-lifecycle-api`, commit `e45481ff`, touched features: `req-1-service-core-employee-directory-lifecycle-api, req-2-web-employee-directory-onboarding-shell`): Project: employee-core-service (ECS-101)

Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).

Acceptance Criteria:
Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.
Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.
Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal.
- **`req-2-web-employee-directory-onboarding-shell`** (branch `feat/employee-management-system-req-2-web-employee-directory-onboarding-shell`, commit `pending`, touched features: `req-2-web-employee-directory-onboarding-shell, req-1-service-core-employee-directory-lifecycle-api`): Project: employee-portal-web (EPW-201) | Depends On: REQ-1

Requirement: Deliver /login, /employees, and an onboarding drawer using React, TypeScript, TanStack Query, React Hook Form, and Zod, enforcing <RoleGuard>, X-Tenant-ID headers, queryClient.clear() on tenant switch, and a 423 read-only banner when suspended.

Acceptance Criteria:
Given an EMPLOYEE role, When /employees loads without admin privileges, Then mutation buttons are hidden and direct calls to restricted routes render a 403 Access Denied state.
Given a 409 Conflict on duplicate email, When submitting the onboarding drawer, Then display an inline conflict error without losing form input.
Given a tenant switch, When the view updates, Then TanStack Query cache is cleared before fetching the new tenant's directory.
