# Database & Persistence Technical Documentation: Employee Management System

- **Persistence Engine:** REST / OpenAPI + TanStack Query Cache
- **Active JPA Entities:** 9

## 1. Entity-Relationship Diagram
```mermaid
erDiagram
  REQ1SERVICECOREEMPLOYEEDIRECTORYLIFECYCLEAVIEWPROPS {
    string endpointPath
    UserRole activeRole
    boolean workspaceLocked
  }
  TANSTACKQUERYFNCONTEXTLIKE {
    readonlyunknown[] queryKey
    AbortSignal signal
  }
  BASEDOMAINRECORD {
    string id
    string name
    string title
    string slug
    string domainSlug
    string taxId
    string adminEmail
    EntityLifecycleStatus status
    string summary
    string description
    string createdAt
    string updatedAt
  }
  BASECREATEPAYLOAD {
    string name
    string title
    string slug
    string domainSlug
    string taxId
    string adminEmail
    string summary
    EntityLifecycleStatus status
  }
  APIPROBLEMDETAIL {
    string title
    string detail
    string message
    number status
  }
  REQ1SERVICECOREEMPLOYEEDIRECTORYLIFECYCLEAVIEWRECORD {
    string id
    string name
    string title
    string slug
    string domainSlug
    string taxId
    string adminEmail
    EntityLifecycleStatus status
    string summary
    string description
    string createdAt
    string updatedAt
  }
  REQ1SERVICECOREEMPLOYEEDIRECTORYLIFECYCLEAVIEWCREATEPAYLOAD {
    string name
    string title
    string slug
    string domainSlug
    string taxId
    string adminEmail
    string summary
    EntityLifecycleStatus status
  }
  REQ1SERVICECOREEMPLOYEEDIRECTORYLIFECYCLEARECORD {
    string id
    string name
    string title
    string slug
    string domainSlug
    string taxId
    string adminEmail
    EntityLifecycleStatus status
    string summary
    string description
    string createdAt
    string updatedAt
  }
  REQ1SERVICECOREEMPLOYEEDIRECTORYLIFECYCLEACREATEPAYLOAD {
    string name
    string title
    string slug
    string domainSlug
    string taxId
    string adminEmail
    string summary
    EntityLifecycleStatus status
  }
```

## 2. Entity Attribute Specifications
### `Req1ServiceCoreEmployeeDirectoryLifecycleAViewProps`
- **`endpointPath`** (`string`)
- **`activeRole`** (`UserRole`)
- **`workspaceLocked`** (`boolean`)

### `TanStackQueryFnContextLike`
- **`queryKey`** (`readonlyunknown[]`)
- **`signal`** (`AbortSignal`)

### `BaseDomainRecord`
- **`id`** (`string`)
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`domainSlug`** (`string`)
- **`taxId`** (`string`)
- **`adminEmail`** (`string`)
- **`status`** (`EntityLifecycleStatus`)
- **`summary`** (`string`)
- **`description`** (`string`)
- **`createdAt`** (`string`)
- **`updatedAt`** (`string`)

### `BaseCreatePayload`
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`domainSlug`** (`string`)
- **`taxId`** (`string`)
- **`adminEmail`** (`string`)
- **`summary`** (`string`)
- **`status`** (`EntityLifecycleStatus`)

### `ApiProblemDetail`
- **`title`** (`string`)
- **`detail`** (`string`)
- **`message`** (`string`)
- **`status`** (`number`)

### `Req1ServiceCoreEmployeeDirectoryLifecycleAViewRecord`
- **`id`** (`string`)
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`domainSlug`** (`string`)
- **`taxId`** (`string`)
- **`adminEmail`** (`string`)
- **`status`** (`EntityLifecycleStatus`)
- **`summary`** (`string`)
- **`description`** (`string`)
- **`createdAt`** (`string`)
- **`updatedAt`** (`string`)

### `Req1ServiceCoreEmployeeDirectoryLifecycleAViewCreatePayload`
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`domainSlug`** (`string`)
- **`taxId`** (`string`)
- **`adminEmail`** (`string`)
- **`summary`** (`string`)
- **`status`** (`EntityLifecycleStatus`)

### `Req1ServiceCoreEmployeeDirectoryLifecycleARecord`
- **`id`** (`string`)
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`domainSlug`** (`string`)
- **`taxId`** (`string`)
- **`adminEmail`** (`string`)
- **`status`** (`EntityLifecycleStatus`)
- **`summary`** (`string`)
- **`description`** (`string`)
- **`createdAt`** (`string`)
- **`updatedAt`** (`string`)

### `Req1ServiceCoreEmployeeDirectoryLifecycleACreatePayload`
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`domainSlug`** (`string`)
- **`taxId`** (`string`)
- **`adminEmail`** (`string`)
- **`summary`** (`string`)
- **`status`** (`EntityLifecycleStatus`)

