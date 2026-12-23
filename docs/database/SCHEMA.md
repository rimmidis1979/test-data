# Database & Persistence Technical Documentation: Employee Management System

- **Persistence Engine:** PostgreSQL + Spring Data JPA + TanStack Query
- **Active JPA Entities:** 19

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
  APPLICATION {
  }
  TANSTACKQUERYFNCONTEXTLIKE {
    readonlyunknown[] queryKey
    AbortSignal signal
  }
  REQ2WEBEMPLOYEEDIRECTORYONBOARDINGSHELLPROPS {
    string endpointPath
    UserRole activeRole
    boolean workspaceLocked
  }
  REQ8WEBDELETEACTIONCONFIRMATIONMODALERRORHVIEWPROPS {
    string endpointPath
    UserRole activeRole
    boolean workspaceLocked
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
  REQ2WEBEMPLOYEEDIRECTORYONBOARDINGSHELLRECORD {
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
  REQ2WEBEMPLOYEEDIRECTORYONBOARDINGSHELLCREATEPAYLOAD {
    string name
    string title
    string slug
    string domainSlug
    string taxId
    string adminEmail
    string summary
    EntityLifecycleStatus status
  }
  REQ8WEBDELETEACTIONCONFIRMATIONMODALERRORHVIEWRECORD {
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
  REQ8WEBDELETEACTIONCONFIRMATIONMODALERRORHVIEWCREATEPAYLOAD {
    string name
    string title
    string slug
    string domainSlug
    string taxId
    string adminEmail
    string summary
    EntityLifecycleStatus status
  }
  REQ8WEBDELETEACTIONCONFIRMATIONMODALERRORHRECORD {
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
  REQ8WEBDELETEACTIONCONFIRMATIONMODALERRORHCREATEPAYLOAD {
    string name
    string title
    string slug
    string domainSlug
    string taxId
    string adminEmail
    string summary
    EntityLifecycleStatus status
  }
  REQ3PROVIDEDELETEBUTTONCAPABILITYVIEWRECORD {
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
  REQ3PROVIDEDELETEBUTTONCAPABILITYVIEWCREATEPAYLOAD {
    string name
    string title
    string slug
    string domainSlug
    string taxId
    string adminEmail
    string summary
    EntityLifecycleStatus status
  }
  REQ3PROVIDEDELETEBUTTONCAPABILITYRECORD {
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
  REQ3PROVIDEDELETEBUTTONCAPABILITYCREATEPAYLOAD {
    string name
    string title
    string slug
    string domainSlug
    string taxId
    string adminEmail
    string summary
    EntityLifecycleStatus status
  }
  REQ3PROVIDEDELETEBUTTONCAPABILITYVIEWPROPS {
    string endpointPath
    UserRole activeRole
    boolean workspaceLocked
    string employeeId
    string employeeName
    'ACTIVE'|'SUSPENDED'|string tenantStatus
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

### `Application`

### `TanStackQueryFnContextLike`
- **`queryKey`** (`readonlyunknown[]`)
- **`signal`** (`AbortSignal`)

### `Req2WebEmployeeDirectoryOnboardingShellProps`
- **`endpointPath`** (`string`)
- **`activeRole`** (`UserRole`)
- **`workspaceLocked`** (`boolean`)

### `Req8WebDeleteActionConfirmationModalErrorHViewProps`
- **`endpointPath`** (`string`)
- **`activeRole`** (`UserRole`)
- **`workspaceLocked`** (`boolean`)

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

### `Req2WebEmployeeDirectoryOnboardingShellRecord`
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

### `Req2WebEmployeeDirectoryOnboardingShellCreatePayload`
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`domainSlug`** (`string`)
- **`taxId`** (`string`)
- **`adminEmail`** (`string`)
- **`summary`** (`string`)
- **`status`** (`EntityLifecycleStatus`)

### `Req8WebDeleteActionConfirmationModalErrorHViewRecord`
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

### `Req8WebDeleteActionConfirmationModalErrorHViewCreatePayload`
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`domainSlug`** (`string`)
- **`taxId`** (`string`)
- **`adminEmail`** (`string`)
- **`summary`** (`string`)
- **`status`** (`EntityLifecycleStatus`)

### `Req8WebDeleteActionConfirmationModalErrorHRecord`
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

### `Req8WebDeleteActionConfirmationModalErrorHCreatePayload`
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`domainSlug`** (`string`)
- **`taxId`** (`string`)
- **`adminEmail`** (`string`)
- **`summary`** (`string`)
- **`status`** (`EntityLifecycleStatus`)

### `Req3ProvideDeleteButtonCapabilityViewRecord`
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

### `Req3ProvideDeleteButtonCapabilityViewCreatePayload`
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`domainSlug`** (`string`)
- **`taxId`** (`string`)
- **`adminEmail`** (`string`)
- **`summary`** (`string`)
- **`status`** (`EntityLifecycleStatus`)

### `Req3ProvideDeleteButtonCapabilityRecord`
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

### `Req3ProvideDeleteButtonCapabilityCreatePayload`
- **`name`** (`string`)
- **`title`** (`string`)
- **`slug`** (`string`)
- **`domainSlug`** (`string`)
- **`taxId`** (`string`)
- **`adminEmail`** (`string`)
- **`summary`** (`string`)
- **`status`** (`EntityLifecycleStatus`)

### `Req3ProvideDeleteButtonCapabilityViewProps`
- **`endpointPath`** (`string`)
- **`activeRole`** (`UserRole`)
- **`workspaceLocked`** (`boolean`)
- **`employeeId`** (`string`)
- **`employeeName`** (`string`)
- **`tenantStatus`** (`'ACTIVE'|'SUSPENDED'|string`)

