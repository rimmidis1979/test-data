package com.platform.service.employeecore.config;

import jakarta.servlet.http.HttpServletRequest;
import java.net.URI;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebPlatformConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOriginPatterns("*")
                .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD")
                .allowedHeaders("*")
                .exposedHeaders("Location", "Content-Type", "X-Tenant-ID")
                .maxAge(3600);
    }

    @RestController
    static class ServiceRootLandingController {

        @GetMapping("/")
        public ResponseEntity<?> index(HttpServletRequest request) {
            String accept = request != null ? request.getHeader("Accept") : null;
            if (accept != null && accept.contains("text/html") && !accept.startsWith("application/json")) {
                return ResponseEntity.status(HttpStatus.FOUND)
                        .location(URI.create("/swagger-ui/index.html"))
                        .build();
            }
            Map<String, Object> info = new LinkedHashMap<>();
            info.put("service", "employee-management-system");
            info.put("status", "UP");
            info.put("timestamp", Instant.now().toString());
            info.put("swaggerUi", "/swagger-ui/index.html");
            info.put("openApiDocs", "/v3/api-docs");
            info.put("health", "/actuator/health");
            return ResponseEntity.ok(info);
        }
    }
}