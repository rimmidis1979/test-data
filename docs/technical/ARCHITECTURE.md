# Technical Architecture Documentation: Employee Management System

## 1. Runtime & Technology Stack
- **Language & Runtime:** TypeScript 5.x
- **Application Framework:** React 19 + Vite + Tailwind CSS
- **Persistence Layer:** REST / OpenAPI + TanStack Query Cache
- **Build & Verification:** npm + Vite + Vitest + JUnit 5 + Isolated Docker Runtime
- **Error Handling Standard:** RFC 7807 `ProblemDetail` (`@RestControllerAdvice GlobalExceptionHandler`)
- **GitHub Code Repository:** `https://github.com/rimmidis1979/test-data.git` (`product/employee-management-system`)

## 2. Component Topology Diagram
```mermaid
flowchart LR
  Browser["Browser User Session"]
  AppShell["App.tsx (QueryClientProvider)"]
  Browser --> AppShell
  RC0["Req1ServiceCoreEmployeeDirectoryLifecycleAView.tsx"]
  AppShell --> RC0
  RC0 --> API0["apiClient.ts"]
  RC2["Req2WebEmployeeDirectoryOnboardingShell.tsx"]
  AppShell --> RC2
  RC2 --> API0["apiClient.ts"]
  API0["apiClient.ts"] --> Backend["Backend REST / OpenAPI Service"]
```

## 3. Live REST API Contract Catalog
| HTTP Method | URI Template | Expected Status | Summary |
| --- | --- | --- | --- |
| `GET` | `/` | `200` | employee-management-system-web Root Endpoint |

