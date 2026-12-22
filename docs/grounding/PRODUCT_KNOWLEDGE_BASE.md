# Product Knowledge Base: test-data

- **Product Slug:** `test-data`
- **Tech Stack:** `{"database":"PostgreSQL + Spring Data JPA","language":"Java 21","buildTool":"Maven","framework":"Spring Boot 3.4","codeBranch":"main","codegenWorkspaceId":"f77b41b5-882d-4d83-ad39-5824e28cd5aa","latestCodeCommitSha":"393db0596e06d5798964091fc3c5e4af2ff04d0e","createdDedicatedRepo":true,"codeBaselineInitialized":true}`
- **Grounded Features Count:** 2
- **Latest Custom Workspace Sync:** `purchase-order-api` (`pending`)

## Grounded Feature Catalog
- **`purchase-order-api`** (Purchase Order API): Add PurchaseOrder entity (UUID id, String orderNumber, BigDecimal totalAmount, String status) and REST CRUD endpoints at /api/v1/purchase-orders while keeping Vendor endpoints intact.
- **`vendor-registry-api`** (Vendor Registry API): Implement Vendor entity (UUID id, String vendorCode, String legalName, String status) and REST CRUD endpoints at /api/v1/vendors.

## Cumulative Requirement Evolution Ledger
- **`vendor-registry-api`** (branch `feat/vendor-registry-api`, commit `d30a7664`, touched features: `vendor-registry-api`): Implement Vendor entity (UUID id, String vendorCode, String legalName, String status) and REST CRUD endpoints at /api/v1/vendors.
- **`purchase-order-api`** (branch `feat/purchase-order-api`, commit `pending`, touched features: `vendor-registry-api, purchase-order-api`): Add PurchaseOrder entity (UUID id, String orderNumber, BigDecimal totalAmount, String status) and REST CRUD endpoints at /api/v1/purchase-orders while keeping Vendor endpoints intact.
