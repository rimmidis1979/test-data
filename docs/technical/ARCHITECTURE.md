# Technical Architecture Documentation: verify-sdlc-lifecycle-11858

## 1. Runtime & Technology Stack
- **Language & Runtime:** Java 21
- **Application Framework:** Spring Boot 3.4
- **Persistence Layer:** PostgreSQL + Spring Data JPA
- **Build & Verification:** Maven + JUnit 5 + Isolated Docker Runtime
- **Error Handling Standard:** RFC 7807 `ProblemDetail` (`@RestControllerAdvice GlobalExceptionHandler`)
- **GitHub Code Repository:** `https://github.com/rimmidis1979/test-data.git` (`main`)

## 2. Component Topology Diagram
```mermaid
flowchart LR
  Client["REST API Consumer / UI"]
  C0["VendorController"]
  Client --> C0
  C1["WebPlatformConfig"]
  Client --> C1
  C2["GlobalExceptionHandler"]
  Client --> C2
  C3["PurchaseOrderController"]
  Client --> C3
  S0["VendorService"]
  C0 --> S0
  S1["PurchaseOrderService"]
  C1 --> S1
  R0["VendorRepository"]
  S0 --> R0
  R0 --> DB[("PostgreSQL / H2 JPA")]
  R1["PurchaseOrderRepository"]
  S1 --> R1
  R1 --> DB[("PostgreSQL / H2 JPA")]
```

## 3. Live REST API Contract Catalog
| HTTP Method | URI Template | Expected Status | Summary |
| --- | --- | --- | --- |
| `GET` | `/actuator/health` | `200` | test-data Health Check |
| `GET` | `/` | `200` | test-data GET / |
| `GET` | `/api/v1/vendors` | `200` | test-data GET /api/v1/vendors |
| `GET` | `/api/v1/vendors/{id}` | `200` | test-data GET /api/v1/vendors/{id} |
| `POST` | `/api/v1/vendors` | `201` | test-data POST /api/v1/vendors |
| `PUT` | `/api/v1/vendors/{id}` | `200` | test-data PUT /api/v1/vendors/{id} |
| `DELETE` | `/api/v1/vendors/{id}` | `204` | test-data DELETE /api/v1/vendors/{id} |
| `DELETE` | `/api/v1/vendors` | `204` | test-data DELETE /api/v1/vendors |
| `GET` | `/api/v1/purchase-orders` | `200` | test-data GET /api/v1/purchase-orders |
| `GET` | `/api/v1/purchase-orders/{id}` | `200` | test-data GET /api/v1/purchase-orders/{id} |
| `POST` | `/api/v1/purchase-orders` | `201` | test-data POST /api/v1/purchase-orders |
| `PUT` | `/api/v1/purchase-orders/{id}` | `200` | test-data PUT /api/v1/purchase-orders/{id} |
| `DELETE` | `/api/v1/purchase-orders/{id}` | `204` | test-data DELETE /api/v1/purchase-orders/{id} |

