# Technical Architecture Documentation: Employee Management System

## 1. Runtime & Technology Stack
- **Language & Runtime:** Java 21 + TypeScript 5.x
- **Application Framework:** Spring Boot 3.4 + React 19 + Vite
- **Persistence Layer:** PostgreSQL + Spring Data JPA + TanStack Query
- **Build & Verification:** Maven + Vite + JUnit 5 / Vitest + JUnit 5 + Isolated Docker Runtime
- **Error Handling Standard:** RFC 7807 `ProblemDetail` (`@RestControllerAdvice GlobalExceptionHandler`)
- **GitHub Code Repository:** `https://github.com/rimmidis1979/test-data.git` (`product/employee-management-system`)

## 2. Component Topology Diagram
```mermaid
flowchart LR
  Client["REST API Consumer / UI"]
  C0["EmployeeController"]
  Client --> C0
  C1["WebPlatformConfig"]
  Client --> C1
  C2["GlobalExceptionHandler"]
  Client --> C2
  S0["EmployeeService"]
  C0 --> S0
  R0["EmployeeRepository"]
  S0 --> R0
  R0 --> DB[("PostgreSQL / H2 JPA")]
```

## 3. Live REST API Contract Catalog
| HTTP Method | URI Template | Expected Status | Summary |
| --- | --- | --- | --- |
| `GET` | `/actuator/health` | `200` | employee-management-system Health Check |
| `GET` | `/` | `200` | employee-management-system GET / |
| `GET` | `/api/v1/employees` | `200` | employee-management-system GET /api/v1/employees |
| `GET` | `/api/v1/employees/{id}` | `200` | employee-management-system GET /api/v1/employees/{id} |
| `POST` | `/api/v1/employees` | `201` | employee-management-system POST /api/v1/employees |
| `PUT` | `/api/v1/employees/{id}` | `200` | employee-management-system PUT /api/v1/employees/{id} |
| `DELETE` | `/api/v1/employees/{id}` | `204` | employee-management-system DELETE /api/v1/employees/{id} |
| `DELETE` | `/api/v1/employees` | `204` | employee-management-system DELETE /api/v1/employees |

