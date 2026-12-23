# Database & Persistence Technical Documentation: Employee Management System

- **Persistence Engine:** PostgreSQL + Spring Data JPA + TanStack Query
- **Active JPA Entities:** 1

## 1. Entity-Relationship Diagram
```mermaid
erDiagram
  EMPLOYEE {
    Long id
    String employeeCode
    Long tenantId
    String email
    String status
    Boolean isDeleted
  }
```

## 2. Entity Attribute Specifications
### `Employee`
- **`id`** (`Long`)
- **`employeeCode`** (`String`)
- **`tenantId`** (`Long`)
- **`email`** (`String`)
- **`status`** (`String`)
- **`isDeleted`** (`Boolean`)

