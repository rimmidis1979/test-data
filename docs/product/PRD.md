# Product Requirements Document (PRD): verify-sdlc-lifecycle-11858

- **Product Identifier:** `test-data`
- **Lifecycle State:** `ACTIVE_EVOLUTION (2 Requirement(s) Committed to Git)`
- **GitHub Repository:** `https://github.com/rimmidis1979/test-data.git` (branch `main` @ `393db059`)
- **Active Product Features:** 2

## 2. Active Feature Catalog
| Feature Key | Feature Name | Status | Capabilities | Description |
| --- | --- | --- | --- | --- |
| `purchase-order-api` | Purchase Order API | `GROUNDED` | REST API | Add PurchaseOrder entity (UUID id, String orderNumber, BigDecimal totalAmount, String status) and REST CRUD endpoints at /api/v1/purchase-orders while keeping Vendor endpoints intact. |
| `vendor-registry-api` | Vendor Registry API | `GROUNDED` | REST API | Implement Vendor entity (UUID id, String vendorCode, String legalName, String status) and REST CRUD endpoints at /api/v1/vendors. |

## 3. Requirement Traceability Matrix
| # | Requirement Workspace | Git Branch | Commit | Status | Objective |
| --- | --- | --- | --- | --- | --- |
| Req #1 | `vendor-registry-api` | `feat/vendor-registry-api` | `d30a7664` | `COMPLETED` | Implement Vendor entity (UUID id, String vendorCode, String legalName, String status) and REST CRUD endpoints at /api/v1/vendors. |
| Req #2 | `purchase-order-api` | `feat/purchase-order-api` | `pending` | `COMPLETED` | Add PurchaseOrder entity (UUID id, String orderNumber, BigDecimal totalAmount, String status) and REST CRUD endpoints at /api/v1/purchase-orders while keeping Vendor endpoints intact. |
