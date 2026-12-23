# Overall Product Documentation: Employee Management System

## 1. Executive Product Overview & Technical Baseline
- **Product Slug:** `test-data`
- **Technology Stack:** Java 21 + TypeScript 5.x · Spring Boot 3.4 + React 19 + Vite · PostgreSQL + Spring Data JPA + TanStack Query · Maven + Vite + JUnit 5 / Vitest
- **Repository & Grounding Branch:** `https://github.com/rimmidis1979/test-data.git` (branch `grounding` @ `0a2db765`)
- **Total Grounded Product Features:** 1
- **Requirements Developed via Child Custom Workspaces:** 1

## 2. Living Product Feature Catalog (Baseline + Custom Workspace Additions)
- **REQ-1 (Service): Core Employee Directory & Lifecycle API** (`req-1-service-core-employee-directory-lifecycle-api` · `GROUNDED`) — _REST API_
  Project: employee-core-service (ECS-101)

Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).

Acceptance Criteria:

Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.

Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.

Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal.

## 3. Product Evolution by Requirement (How Each Custom Workspace Evolved the Product)
### Requirement 1 — REQ-1 (Service): Core Employee Directory & Lifecycle API (Custom Workspace `req-1-service-core-employee-directory-lifecycle-api`)
- **Requirement Objective:** Project: employee-core-service (ECS-101)

Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).

Acceptance Criteria:

Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.

Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.

Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal.
- **Delivery Status & Git Lineage:** `COMPLETED` on branch `feat/test-data-req-1-service-core-employee-directory-lifecycle-api` (`pending`)
- **New Features Added to Product:** **REQ-1 (Service): Core Employee Directory & Lifecycle API** (`req-1-service-core-employee-directory-lifecycle-api`)
- **Custom Workspace Deliverables:** `3` documentation artifact(s), `22` committed/code file(s) · Maven Compile `PASSED`, JUnit 5 Tests `10/10`

