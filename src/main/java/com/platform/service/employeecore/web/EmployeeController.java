package com.platform.service.employeecore.web;

import com.platform.service.employeecore.dto.EmployeeCreateRequest;
import com.platform.service.employeecore.dto.EmployeeUpdateRequest;
import com.platform.service.employeecore.dto.EmployeeResponse;
import com.platform.service.employeecore.service.EmployeeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.net.URI;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@Tag(name = "Employee", description = "API endpoints for Employee operations")
@Slf4j
@RequiredArgsConstructor
@RestController
@RequestMapping("/api/v1/employees")
public class EmployeeController {

    private final EmployeeService service;

    @Operation(summary = "Get all Employees paginated")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully retrieved page")
    })
    @GetMapping
    public ResponseEntity<Page<EmployeeResponse>> getAll(@PageableDefault(size = 20) Pageable pageable) {
        log.debug("REST request to get a page of Employees");
        return ResponseEntity.ok(service.findAll(pageable));
    }

    @Operation(summary = "Get Employee by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Found"),
        @ApiResponse(responseCode = "404", description = "Not found")
    })
    @GetMapping("/{id}")
    public ResponseEntity<EmployeeResponse> getById(@PathVariable Long id) {
        log.debug("REST request to get Employee : {}", id);
        return ResponseEntity.ok(service.findById(id));
    }

    @Operation(summary = "Create new Employee")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Created"),
        @ApiResponse(responseCode = "400", description = "Validation error")
    })
    @PostMapping
    public ResponseEntity<EmployeeResponse> create(@Valid @RequestBody EmployeeCreateRequest request) {
        log.debug("REST request to save Employee : {}", request);
        EmployeeResponse result = service.create(request);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(result.id())
                .toUri();
        return ResponseEntity.created(location).body(result);
    }

    @Operation(summary = "Update existing Employee")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Updated"),
        @ApiResponse(responseCode = "404", description = "Not found"),
        @ApiResponse(responseCode = "400", description = "Validation error")
    })
    @PutMapping("/{id}")
    public ResponseEntity<EmployeeResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeUpdateRequest request) {
        log.debug("REST request to update Employee : {}, {}", id, request);
        return ResponseEntity.ok(service.update(id, request));
    }

    @Operation(summary = "Delete Employee by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Deleted"),
        @ApiResponse(responseCode = "404", description = "Not found")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        log.debug("REST request to delete Employee : {}", id);
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Delete all Employee records")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "All records deleted")
    })
    @DeleteMapping
    public ResponseEntity<Void> deleteAll() {
        log.debug("REST request to delete all Employee records");
        service.deleteAll();
        return ResponseEntity.noContent().build();
    }
}