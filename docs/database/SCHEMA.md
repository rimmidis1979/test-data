# Database & Persistence Technical Documentation: verify-sdlc-lifecycle-11858

- **Persistence Engine:** PostgreSQL + Spring Data JPA
- **Active JPA Entities:** 1

## 1. Entity-Relationship Diagram
```mermaid
erDiagram
  VENDOR {
    Long id
    String vendorCode
    String legalName
    String status
    Boolean isActive
    Integer rating
  }
```

## 2. Entity Attribute Specifications
### `Vendor`
- **`id`** (`Long`)
- **`vendorCode`** (`String`)
- **`legalName`** (`String`)
- **`status`** (`String`)
- **`isActive`** (`Boolean`)
- **`rating`** (`Integer`)

