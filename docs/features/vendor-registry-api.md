# Feature: Vendor Registry API

- **Feature Key:** `vendor-registry-api`
- **Status:** `GROUNDED`
- **Last Updated By Custom Workspace:** `purchase-order-api` (`feat/purchase-order-api` @ `pending`)
- **Capabilities:** REST API

## Specification
Implement Vendor entity (UUID id, String vendorCode, String legalName, String status) and REST CRUD endpoints at /api/v1/vendors.

## Latest Requirement Delta (`purchase-order-api`)
Add PurchaseOrder entity (UUID id, String orderNumber, BigDecimal totalAmount, String status) and REST CRUD endpoints at /api/v1/purchase-orders while keeping Vendor endpoints intact.
