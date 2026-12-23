# Product Knowledge Base: employee-management-system

- **Product Slug:** `employee-management-system`
- **Tech Stack:** `{"database":"PostgreSQL + Spring Data JPA + TanStack Query","language":"Java 21 + TypeScript 5.x","buildTool":"Maven + Vite + JUnit 5 / Vitest","framework":"Spring Boot 3.4 + React 19 + Vite","codeBranch":"product/employee-management-system","frontendAppSlug":"employee-portal-web","frontendLanguage":"TypeScript 5.x","frontendBuildTool":"npm + Vite + Vitest","frontendFramework":"React 19 + Vite + Tailwind CSS","codegenWorkspaceId":"94d6c40c-1faf-3a83-8f34-f3468fedf456","latestCodeCommitSha":"206607e728fde10d51e6e3917539827a599fa4a9","createdDedicatedRepo":false,"codeBaselineInitialized":true,"latestTestExecutionReport":{"status":"PASSED","suites":[{"id":"BACKEND_JUNIT5","title":"Backend Service Standalone Java 21 Maven & JUnit 5 Suite (employee-management-system)","runner":"MAVEN_SUREFIRE_JUNIT5","status":"PASSED","testsRun":10,"testCases":[{"name":"ApplicationTests.contextLoads()","detail":"JUnit 5 passed in 43ms","status":"PASSED","target":"com.platform.service.employeecore.ApplicationTests","suiteId":"BACKEND_JUNIT5","durationMs":43},{"name":"EmployeeServiceTest.updateWhenMissingThrowsResourceNotFoundException()","detail":"JUnit 5 passed in 1655ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":1655},{"name":"EmployeeServiceTest.deleteWhenPresentDeletesEntity()","detail":"JUnit 5 passed in 16ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":16},{"name":"EmployeeServiceTest.findByIdWhenMissingThrowsResourceNotFoundException()","detail":"JUnit 5 passed in 8ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":8},{"name":"EmployeeServiceTest.deleteWhenMissingThrowsResourceNotFoundException()","detail":"JUnit 5 passed in 5ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":5},{"name":"EmployeeServiceTest.deleteAllRemovesAllEntities()","detail":"JUnit 5 passed in 3ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":3},{"name":"EmployeeServiceTest.createPersistsAndReturnsMappedResponse()","detail":"JUnit 5 passed in 9ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":9},{"name":"EmployeeServiceTest.updateWhenPresentUpdatesAndReturnsResponse()","detail":"JUnit 5 passed in 6ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":6},{"name":"EmployeeServiceTest.findAllReturnsMappedPage()","detail":"JUnit 5 passed in 15ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":15},{"name":"EmployeeServiceTest.findByIdWhenPresentReturnsResponse()","detail":"JUnit 5 passed in 5ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":5}],"durationMs":22983,"testsFailed":0,"testsPassed":10,"consoleOutput":"-------------------------------------------------------\n[INFO] Running com.platform.service.employeecore.service.EmployeeServiceTest\n[INFO] Tests run: 9, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 1.781 s -- in com.platform.service.employeecore.service.EmployeeServiceTest\n[INFO] Running com.platform.service.employeecore.ApplicationTests\n[INFO] Tests run: 1, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 8.734 s -- in com.platform.service.employeecore.ApplicationTests\n[INFO] \n[INFO] Results:\n[INFO] \n[INFO] Tests run: 10, Failures: 0, Errors: 0, Skipped: 0\n[INFO] \n[INFO] \n[INFO] --- jacoco-maven-plugin:0.8.12:report (report) @ employee-management-system ---\n[INFO] Skipping JaCoCo execution because property jacoco.skip is set.\n[INFO] \n[INFO] --- maven-jar-plugin:3.4.2:jar (default-jar) @ employee-management-system ---\n[INFO] Building jar: /shared/codegen-workspaces/94d6c40c-1faf-3a83-8f34-f3468fedf456/target/employee-management-system-1.0.0-SNAPSHOT.jar\n[INFO] \n[INFO] --- spring-boot-maven-plugin:3.4.2:repackage (repackage) @ employee-management-system ---\n[INFO] Replacing main artifact /shared/codegen-workspaces/94d6c40c-1faf-3a83-8f34-f3468fedf456/target/employee-management-system-1.0.0-SNAPSHOT.jar with repackaged archive, adding nested dependencies in BOOT-INF/.\n[INFO] The original artifact has been renamed to /shared/codegen-workspaces/94d6c40c-1faf-3a83-8f34-f3468fedf456/target/employee-management-system-1.0.0-SNAPSHOT.jar.original\n[INFO] ------------------------------------------------------------------------\n[INFO] BUILD SUCCESS\n[INFO] ------------------------------------------------------------------------\n[INFO] Total time:  18.038 s\n[INFO] Finished at: 2026-12-23T17:56:41Z\n[INFO] ------------------------------------------------------------------------","targetApplication":"employee-management-system"},{"id":"BACKEND_LIVE_SERVICE_LOGIC","title":"Backend Service Standalone Live API & Contract Suite — OpenAPI, CRUD & Validation (:18100)","runner":"LIVE_OPENAPI_CRUD_AND_TENANT_VERIFIER","status":"PASSED","testsRun":9,"testCases":[{"name":"Service Liveness & Readiness (/actuator/health on :18100)","detail":"HTTP 200 UP in 8ms on unique Service Port :18100","status":"PASSED","target":"http://localhost:18100/actuator/health","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":8},{"name":"OpenAPI 3.1 Specification & Schema Contract (/v3/api-docs on :18100)","detail":"Verified OpenAPI 3.1 contract (3 path(s), 6 DTO schema(s)) in 7ms","status":"PASSED","target":"http://localhost:18100/v3/api-docs","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":7},{"name":"Service Collection Query & Pagination — GET /api/v1/employees","detail":"HTTP 200 JSON in 9ms","status":"PASSED","target":"http://localhost:18100/api/v1/employees","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":9},{"name":"Service Missing-Entity 404 Guard — GET /api/v1/employees/{missingId}","detail":"Returned structured HTTP 404 ProblemDetail (zero 500 leak)","status":"PASSED","target":"http://localhost:18100/api/v1/employees/{id}","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":28},{"name":"Service Input Validation & Deserialization Guard — POST /api/v1/employees (4xx on invalid payload)","detail":"Rejected invalid payload cleanly with HTTP 400 (zero unhandled 500)","status":"PASSED","target":"http://localhost:18100/api/v1/employees","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":39},{"name":"Service Stateful Create & JPA Persistence — POST /api/v1/employees","detail":"Persisted entity id=1 (HTTP 201 in 215ms)","status":"PASSED","target":"http://localhost:18100/api/v1/employees","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":215},{"name":"Service Read-By-ID Round-Trip — GET /api/v1/employees/{id}","detail":"Retrieved persisted entity 1 (HTTP 200 in 9ms)","status":"PASSED","target":"http://localhost:18100/api/v1/employees/1","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":9},{"name":"Service Multi-Tenant Boundary Guard — GET /api/v1/employees/{id} (Cross-Tenant Probe)","detail":"Verified cross-tenant query handling (HTTP 200, zero 500 error)","status":"PASSED","target":"X-Tenant-ID: employee-management-system-beta-1281","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":8},{"name":"Service Delete Lifecycle & Test Data Cleanup — DELETE /api/v1/employees/{id}","detail":"Deleted entity cleanly (HTTP 204 in 455ms)","status":"PASSED","target":"http://localhost:18100/api/v1/employees/{id}","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":455}],"durationMs":809,"testsFailed":0,"testsPassed":9,"targetApplication":"agentic-deployed-employee-management-system"}],"success":true,"summary":"Executed 19 standalone Backend Service test case(s) across 2 suite(s) in 23.9s: 19 passed, 0 failed (strictly zero UI scripts executed).","testCases":[{"name":"ApplicationTests.contextLoads()","detail":"JUnit 5 passed in 43ms","status":"PASSED","target":"com.platform.service.employeecore.ApplicationTests","suiteId":"BACKEND_JUNIT5","durationMs":43},{"name":"EmployeeServiceTest.updateWhenMissingThrowsResourceNotFoundException()","detail":"JUnit 5 passed in 1655ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":1655},{"name":"EmployeeServiceTest.deleteWhenPresentDeletesEntity()","detail":"JUnit 5 passed in 16ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":16},{"name":"EmployeeServiceTest.findByIdWhenMissingThrowsResourceNotFoundException()","detail":"JUnit 5 passed in 8ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":8},{"name":"EmployeeServiceTest.deleteWhenMissingThrowsResourceNotFoundException()","detail":"JUnit 5 passed in 5ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":5},{"name":"EmployeeServiceTest.deleteAllRemovesAllEntities()","detail":"JUnit 5 passed in 3ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":3},{"name":"EmployeeServiceTest.createPersistsAndReturnsMappedResponse()","detail":"JUnit 5 passed in 9ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":9},{"name":"EmployeeServiceTest.updateWhenPresentUpdatesAndReturnsResponse()","detail":"JUnit 5 passed in 6ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":6},{"name":"EmployeeServiceTest.findAllReturnsMappedPage()","detail":"JUnit 5 passed in 15ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":15},{"name":"EmployeeServiceTest.findByIdWhenPresentReturnsResponse()","detail":"JUnit 5 passed in 5ms","status":"PASSED","target":"com.platform.service.employeecore.service.EmployeeServiceTest","suiteId":"BACKEND_JUNIT5","durationMs":5},{"name":"Service Liveness & Readiness (/actuator/health on :18100)","detail":"HTTP 200 UP in 8ms on unique Service Port :18100","status":"PASSED","target":"http://localhost:18100/actuator/health","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":8},{"name":"OpenAPI 3.1 Specification & Schema Contract (/v3/api-docs on :18100)","detail":"Verified OpenAPI 3.1 contract (3 path(s), 6 DTO schema(s)) in 7ms","status":"PASSED","target":"http://localhost:18100/v3/api-docs","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":7},{"name":"Service Collection Query & Pagination — GET /api/v1/employees","detail":"HTTP 200 JSON in 9ms","status":"PASSED","target":"http://localhost:18100/api/v1/employees","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":9},{"name":"Service Missing-Entity 404 Guard — GET /api/v1/employees/{missingId}","detail":"Returned structured HTTP 404 ProblemDetail (zero 500 leak)","status":"PASSED","target":"http://localhost:18100/api/v1/employees/{id}","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":28},{"name":"Service Input Validation & Deserialization Guard — POST /api/v1/employees (4xx on invalid payload)","detail":"Rejected invalid payload cleanly with HTTP 400 (zero unhandled 500)","status":"PASSED","target":"http://localhost:18100/api/v1/employees","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":39},{"name":"Service Stateful Create & JPA Persistence — POST /api/v1/employees","detail":"Persisted entity id=1 (HTTP 201 in 215ms)","status":"PASSED","target":"http://localhost:18100/api/v1/employees","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":215},{"name":"Service Read-By-ID Round-Trip — GET /api/v1/employees/{id}","detail":"Retrieved persisted entity 1 (HTTP 200 in 9ms)","status":"PASSED","target":"http://localhost:18100/api/v1/employees/1","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":9},{"name":"Service Multi-Tenant Boundary Guard — GET /api/v1/employees/{id} (Cross-Tenant Probe)","detail":"Verified cross-tenant query handling (HTTP 200, zero 500 error)","status":"PASSED","target":"X-Tenant-ID: employee-management-system-beta-1281","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":8},{"name":"Service Delete Lifecycle & Test Data Cleanup — DELETE /api/v1/employees/{id}","detail":"Deleted entity cleanly (HTTP 204 in 455ms)","status":"PASSED","target":"http://localhost:18100/api/v1/employees/{id}","suiteId":"BACKEND_LIVE_SERVICE_LOGIC","durationMs":455}],"durationMs":23925,"executedAt":"2026-12-23T17:56:42.062935340Z","layerScope":"SERVICE_STANDALONE","productSlug":"employee-management-system","totalSuites":2,"workspaceId":"15902247-0f0d-485b-beec-3ea1e40a66b4","overallPassed":true,"totalTestsRun":19,"workspaceName":"REQ-1 (Service): Core Employee Directory & Lifecycle API","workspaceType":"CUSTOM","totalTestsFailed":0,"totalTestsPassed":19},"frontendCodegenWorkspaceId":"2e6895c5-8269-3ab4-8cfc-2ff03a89b0e6","frontendBaselineInitialized":true,"consolidatedBackendWorkspaceId":"94d6c40c-1faf-3a83-8f34-f3468fedf456"}`
- **Grounded Features Count:** 4
- **Latest Custom Workspace Sync:** `req-8-web-delete-action-confirmation-modal-error-handling` (`pending`)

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
- **`req-7-service-soft-delete-retention-api-employee-core-service`** (REQ-7 (Service): Soft-Delete & Retention API (employee-core-service)): Project: employee-core-service (ECS-104) | Extends: REQ-1, REQ-3, REQ-5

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
- **`req-8-web-delete-action-confirmation-modal-error-handling`** (REQ-8 (Web): Delete Action, Confirmation Modal & Error Handling): Project: employee-portal-web (EPW-204) | Extends: REQ-2, REQ-6, Integrates: REQ-7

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
- **`req-2-web-employee-directory-onboarding-shell`** (branch `feat/employee-management-system-req-2-web-employee-directory-onboarding-shell`, commit `52d6be30`, touched features: `req-2-web-employee-directory-onboarding-shell, req-1-service-core-employee-directory-lifecycle-api`): Project: employee-portal-web (EPW-201) | Depends On: REQ-1

Requirement: Deliver /login, /employees, and an onboarding drawer using React, TypeScript, TanStack Query, React Hook Form, and Zod, enforcing <RoleGuard>, X-Tenant-ID headers, queryClient.clear() on tenant switch, and a 423 read-only banner when suspended.

Acceptance Criteria:
Given an EMPLOYEE role, When /employees loads without admin privileges, Then mutation buttons are hidden and direct calls to restricted routes render a 403 Access Denied state.
Given a 409 Conflict on duplicate email, When submitting the onboarding drawer, Then display an inline conflict error without losing form input.
Given a tenant switch, When the view updates, Then TanStack Query cache is cleared before fetching the new tenant's directory.
- **`req-7-service-soft-delete-retention-api-employee-core-service`** (branch `feat/employee-management-system-req-7-service-soft-delete-retention-api-employee-core-service`, commit `206607e7`, touched features: `req-1-service-core-employee-directory-lifecycle-api, req-2-web-employee-directory-onboarding-shell, req-7-service-soft-delete-retention-api-employee-core-service`): Project: employee-core-service (ECS-104) | Extends: REQ-1, REQ-3, REQ-5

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
- **`req-8-web-delete-action-confirmation-modal-error-handling`** (branch `feat/employee-management-system-req-8-web-delete-action-confirmation-modal-error-handling`, commit `pending`, touched features: `req-7-service-soft-delete-retention-api-employee-core-service, req-2-web-employee-directory-onboarding-shell, req-1-service-core-employee-directory-lifecycle-api, req-8-web-delete-action-confirmation-modal-error-handling`): Project: employee-portal-web (EPW-204) | Extends: REQ-2, REQ-6, Integrates: REQ-7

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
