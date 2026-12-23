# Vendor Management Service

Production-ready Spring Boot microservice scaffolded deterministically by the Platform Scaffolding Agent Service.

## Architecture & Standards
- **Runtime:** Java 21 (LTS)
- **Framework:** Spring Boot 3.4.2
- **Package Base:** `com.platform.service.vendormanagement`
- **Build System:** Maven 3.9+

### Standard Package Layout
```text
com.platform.service.vendormanagement
 ├── Application.java       # Spring Boot Application bootstrap entrypoint
 ├── config/                # Framework & security configuration beans
 ├── domain/                # Core domain aggregates and entities
 ├── repository/            # Data persistence contracts
 ├── service/               # Transactional service orchestration
 ├── web/                   # REST controller presentation layer
 ├── exception/             # Global error handlers and exceptions
 └── dto/                   # Request/response contracts
```

## Building and Testing
```bash
# Validate syntactic correctness
mvn -q validate

# Run unit & integration tests
mvn clean verify
```

## Running Locally
```bash
# Start with local profile (in-memory datasource)
mvn spring-boot:run -Dspring-boot.run.profiles=local
```

## Health & Observability
- Health Check: `GET http://localhost:7001/actuator/health`
- Metrics: `GET http://localhost:7001/actuator/metrics`
- Prometheus: `GET http://localhost:7001/actuator/prometheus`