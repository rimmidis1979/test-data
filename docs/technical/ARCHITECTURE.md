# Technical Architecture Documentation: temp-ui-verify-product

## 1. Runtime & Technology Stack
- **Language & Runtime:** TypeScript 5.x
- **Application Framework:** React 19 + Vite + Tailwind CSS
- **Persistence Layer:** REST / OpenAPI + TanStack Query Cache
- **Build & Verification:** npm + Vite + Vitest + JUnit 5 + Isolated Docker Runtime
- **Error Handling Standard:** RFC 7807 `ProblemDetail` (`@RestControllerAdvice GlobalExceptionHandler`)
- **GitHub Code Repository:** `https://github.com/rimmidis1979/test-data.git` (`product/temp-ui-verify-product`)

## 2. Component Topology Diagram
```mermaid
flowchart LR
  Browser["Browser User Session"]
  AppShell["App.tsx (QueryClientProvider)"]
  Browser --> AppShell
  RC1["UiReq01TenantWorkspaceLockShell.tsx"]
  AppShell --> RC1
  RC1 --> API0["apiClient.ts"]
  API0["apiClient.ts"] --> Backend["Backend REST / OpenAPI Service"]
```

## 3. Live REST API Contract Catalog
_No REST controller endpoints generated yet. Execute Requirement #1 to populate live OpenAPI contracts._

