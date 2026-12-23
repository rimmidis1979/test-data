# =============================================================================
# Stage 1: Build & Package
# =============================================================================
ARG DOCKER_REGISTRY=""
FROM ${DOCKER_REGISTRY}maven:3.9-eclipse-temurin-21-alpine AS builder
WORKDIR /build

COPY pom.xml .
COPY src ./src
RUN mvn -B -ntp -T 1C package -DskipTests

# =============================================================================
# Stage 2: Minimal Runtime
# =============================================================================
FROM ${DOCKER_REGISTRY}eclipse-temurin:21-jre-alpine
WORKDIR /app

RUN addgroup -S spring && adduser -S spring -G spring
USER spring:spring

COPY --from=builder --chown=spring:spring /build/target/*.jar app.jar

ENV SERVER_PORT=7001
EXPOSE 7001
ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-XX:MaxRAMPercentage=75.0", "-jar", "app.jar"]