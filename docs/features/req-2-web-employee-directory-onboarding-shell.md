# Feature: REQ-2 (Web): Employee Directory & Onboarding Shell

- **Feature Key:** `req-2-web-employee-directory-onboarding-shell`
- **Status:** `GROUNDED`
- **Last Updated By Custom Workspace:** `req-3-provide-delete-button-capability` (`feat/employee-management-system-req-3-provide-delete-button-capability` @ `pending`)
- **Capabilities:** REST API, Audit & Telemetry

## Specification
Project: employee-portal-web (EPW-201) | Depends On: REQ-1

Requirement: Deliver /login, /employees, and an onboarding drawer using React, TypeScript, TanStack Query, React Hook Form, and Zod, enforcing <RoleGuard>, X-Tenant-ID headers, queryClient.clear() on tenant switch, and a 423 read-only banner when suspended.

Acceptance Criteria:

Given an EMPLOYEE role, When /employees loads without admin privileges, Then mutation buttons are hidden and direct calls to restricted routes render a 403 Access Denied state.

Given a 409 Conflict on duplicate email, When submitting the onboarding drawer, Then display an inline conflict error without losing form input.

Given a tenant switch, When the view updates, Then TanStack Query cache is cleared before fetching the new tenant's directory.

## Latest Requirement Delta (`req-3-provide-delete-button-capability`)
Provide delete icon next to employee so it can call service api to delete the employee from database

Target Layer: WEB_UI_LAYER
Which architecture layer should this Requirement Workspace implement? Web Layer — Frontend Web Application (React 19 / TypeScript SPA consuming Backend APIs)
Which REST API endpoints, validation constraints, or UI behaviors should be enforced? (Existing Service endpoints discovered: /api/v1/employees, /api/v1/employees/{id}) Full CRUD operations with input validation & RFC 7807 error handling
