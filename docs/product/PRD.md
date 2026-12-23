# Product Requirements Document (PRD): Employee Management System

- **Product Identifier:** `test-data`
- **Lifecycle State:** `ACTIVE_EVOLUTION (1 Requirement(s) Committed to Git)`
- **GitHub Repository:** `https://github.com/rimmidis1979/test-data.git` (branch `product/employee-management-system` @ `0a2db765`)
- **Active Product Features:** 1

## 2. Active Feature Catalog
| Feature Key | Feature Name | Status | Capabilities | Description |
| --- | --- | --- | --- | --- |
| `req-1-service-core-employee-directory-lifecycle-api` | REQ-1 (Service): Core Employee Directory & Lifecycle API | `GROUNDED` | REST API | Project: employee-core-service (ECS-101)  Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).  Acceptance Criteria:  Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.  Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.  Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal. |

## 3. Requirement Traceability Matrix
| # | Requirement Workspace | Git Branch | Commit | Status | Objective |
| --- | --- | --- | --- | --- | --- |
| Req #1 | `req-1-service-core-employee-directory-lifecycle-api` | `feat/test-data-req-1-service-core-employee-directory-lifecycle-api` | `pending` | `COMPLETED` | Project: employee-core-service (ECS-101)  Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).  Acceptance Criteria:  Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.  Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.  Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal. |
