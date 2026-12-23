# Database & Persistence Technical Documentation: temp-ui-verify-product

- **Persistence Engine:** REST / OpenAPI + TanStack Query Cache
- **Active JPA Entities:** 4

## 1. Entity-Relationship Diagram
```mermaid
erDiagram
  UIREQ01TENANTWORKSPACELOCKSHELLPROPS {
    string endpointPath
    UserRole activeRole
    boolean workspaceLocked
  }
  UIREQ01TENANTWORKSPACELOCKSHELLRECORD {
    string id
    string name
    string title
    string slug
    EntityLifecycleStatus|string status
    string summary
    string description
    string createdAt
    string updatedAt
  }
  UIREQ01TENANTWORKSPACELOCKSHELLCREATEPAYLOAD {
    string name
    string title
    string slug
    string summary
    EntityLifecycleStatus|string status
  }
  APIPROBLEMDETAIL {
    string title
    string detail
    string message
    number status
  }
```

## 2. Entity Attribute Specifications
### `UiReq01TenantWorkspaceLockShellProps`
- **`endpointPath`** (`string`)
- **`activeRole`** (`UserRole`)
- **`workspaceLocked`** (`boolean`)

### `UiReq01TenantWorkspaceLockShellRecord`
- **`id`** (`string`)
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`status`** (`EntityLifecycleStatus|string`)
- **`summary`** (`string`)
- **`description`** (`string`)
- **`createdAt`** (`string`)
- **`updatedAt`** (`string`)

### `UiReq01TenantWorkspaceLockShellCreatePayload`
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`summary`** (`string`)
- **`status`** (`EntityLifecycleStatus|string`)

### `ApiProblemDetail`
- **`title`** (`string`)
- **`detail`** (`string`)
- **`message`** (`string`)
- **`status`** (`number`)

