# Feature Delta Specification — `purchase-order-api`

- **Working Branch:** `feat/purchase-order-api`
- **Base Grounding Branch:** `grounding` (`31a03f9c`)
- **Impacted Existing Features:** vendor-registry-api
- **New Features Added:** 1

## Requirement Objective
Add PurchaseOrder entity (UUID id, String orderNumber, BigDecimal totalAmount, String status) and REST CRUD endpoints at /api/v1/purchase-orders while keeping Vendor endpoints intact.

## Grounded Context References
Inherited **6** grounded document(s) from parent product knowledge base.