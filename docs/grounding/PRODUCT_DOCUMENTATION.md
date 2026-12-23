# Overall Product Documentation: Employee Management System

## 1. Executive Product Overview & Technical Baseline
- **Product Slug:** `employee-management-system`
- **Technology Stack:** Java 21 + TypeScript 5.x · Spring Boot 3.4 + React 19 + Vite · PostgreSQL + Spring Data JPA + TanStack Query · Maven + Vite + JUnit 5 / Vitest
- **Repository & Grounding Branch:** `https://github.com/rimmidis1979/test-data.git` (branch `grounding` @ `7b0fb8ef`)
- **Total Grounded Product Features:** 2
- **Requirements Developed via Child Custom Workspaces:** 2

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
- **Delivery Status & Git Lineage:** `COMPLETED` on branch `feat/employee-management-system-req-2-web-employee-directory-onboarding-shell` (`pending`)
- **Existing Product Features Enhanced:** **REQ-2 (Web): Employee Directory & Onboarding Shell** (`req-2-web-employee-directory-onboarding-shell`), **REQ-1 (Service): Core Employee Directory & Lifecycle API** (`req-1-service-core-employee-directory-lifecycle-api`)
- **Custom Workspace Deliverables:** `3` documentation artifact(s), `12` committed/code file(s) · Maven Compile `PASSED`, JUnit 5 Tests `0/0`

