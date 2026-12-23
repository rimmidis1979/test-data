# Feature Delta Specification — `req-2-web-employee-directory-onboarding-shell`

- **Working Branch:** `feat/req-2-web-employee-directory-onboarding-shell`
- **Base Grounding Branch:** `grounding` (`7b0fb8ef`)
- **Impacted Existing Features:** req-2-web-employee-directory-onboarding-shell, req-1-service-core-employee-directory-lifecycle-api
- **New Features Added:** 0

## Requirement Objective
Project: employee-portal-web (EPW-201) | Depends On: REQ-1

Requirement: Deliver /login, /employees, and an onboarding drawer using React, TypeScript, TanStack Query, React Hook Form, and Zod, enforcing <RoleGuard>, X-Tenant-ID headers, queryClient.clear() on tenant switch, and a 423 read-only banner when suspended.

Acceptance Criteria:
Given an EMPLOYEE role, When /employees loads without admin privileges, Then mutation buttons are hidden and direct calls to restricted routes render a 403 Access Denied state.
Given a 409 Conflict on duplicate email, When submitting the onboarding drawer, Then display an inline conflict error without losing form input.
Given a tenant switch, When the view updates, Then TanStack Query cache is cleared before fetching the new tenant's directory.

## Grounded Context References
Inherited **10** grounded document(s) from parent product knowledge base.