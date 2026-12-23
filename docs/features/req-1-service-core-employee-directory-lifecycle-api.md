# Feature: REQ-1 (Service): Core Employee Directory & Lifecycle API

- **Feature Key:** `req-1-service-core-employee-directory-lifecycle-api`
- **Status:** `GROUNDED`
- **Last Updated By Custom Workspace:** `req-3-provide-delete-button-capability` (`feat/employee-management-system-req-3-provide-delete-button-capability` @ `pending`)
- **Capabilities:** REST API

## Specification
roject: employee-core-service (ECS-101)

Requirement: Provide tenant-scoped POST /api/v1/employees, GET /api/v1/employees, GET /api/v1/employees/{id}, and PATCH /api/v1/employees/{id}/status with auto-generated employee_code (EMP-YYYY-NNNN), UNIQUE (tenant_id, email) per tenant, NUMERIC(12,2) base salary/rate fields, and soft-delete (is_deleted = FALSE).

Acceptance Criteria:

Given a valid employee payload and X-Tenant-ID matching the JWT tenant_id, When POST /api/v1/employees is called by HR_MANAGER, Then return 201 Created with status = PENDING_VERIFICATION.

Given a duplicate email within the same tenant, When POST /api/v1/employees is called, Then return 409 Conflict; the same email in a separate tenant succeeds.

Given a DELETE request on /api/v1/employees/{id}, When executed, Then return 405 Method Not Allowed with zero physical row removal.

## Latest Requirement Delta (`req-3-provide-delete-button-capability`)
Provide delete icon next to employee so it can call service api to delete the employee from database

Target Layer: WEB_UI_LAYER
Which architecture layer should this Requirement Workspace implement? Web Layer — Frontend Web Application (React 19 / TypeScript SPA consuming Backend APIs)
Which REST API endpoints, validation constraints, or UI behaviors should be enforced? (Existing Service endpoints discovered: /api/v1/employees, /api/v1/employees/{id}) Full CRUD operations with input validation & RFC 7807 error handling
