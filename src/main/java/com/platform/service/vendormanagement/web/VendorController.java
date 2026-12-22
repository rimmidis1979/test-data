package com.platform.service.vendormanagement.web;

import com.platform.service.vendormanagement.dto.VendorCreateRequest;
import com.platform.service.vendormanagement.dto.VendorUpdateRequest;
import com.platform.service.vendormanagement.dto.VendorResponse;
import com.platform.service.vendormanagement.service.VendorService;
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

@Tag(name = "Vendor", description = "API endpoints for Vendor operations")
@Slf4j
@RequiredArgsConstructor
@RestController
@RequestMapping("/api/v1/vendors")
public class VendorController {

    private final VendorService service;

    @Operation(summary = "Get all Vendors paginated")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully retrieved page")
    })
    @GetMapping
    public ResponseEntity<Page<VendorResponse>> getAll(@PageableDefault(size = 20) Pageable pageable) {
        log.debug("REST request to get a page of Vendors");
        return ResponseEntity.ok(service.findAll(pageable));
    }

    @Operation(summary = "Get Vendor by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Found"),
        @ApiResponse(responseCode = "404", description = "Not found")
    })
    @GetMapping("/{id}")
    public ResponseEntity<VendorResponse> getById(@PathVariable Long id) {
        log.debug("REST request to get Vendor : {}", id);
        return ResponseEntity.ok(service.findById(id));
    }

    @Operation(summary = "Create new Vendor")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Created"),
        @ApiResponse(responseCode = "400", description = "Validation error")
    })
    @PostMapping
    public ResponseEntity<VendorResponse> create(@Valid @RequestBody VendorCreateRequest request) {
        log.debug("REST request to save Vendor : {}", request);
        VendorResponse result = service.create(request);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(result.id())
                .toUri();
        return ResponseEntity.created(location).body(result);
    }

    @Operation(summary = "Update existing Vendor")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Updated"),
        @ApiResponse(responseCode = "404", description = "Not found"),
        @ApiResponse(responseCode = "400", description = "Validation error")
    })
    @PutMapping("/{id}")
    public ResponseEntity<VendorResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody VendorUpdateRequest request) {
        log.debug("REST request to update Vendor : {}, {}", id, request);
        return ResponseEntity.ok(service.update(id, request));
    }

    @Operation(summary = "Delete Vendor by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Deleted"),
        @ApiResponse(responseCode = "404", description = "Not found")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        log.debug("REST request to delete Vendor : {}", id);
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Delete all Vendor records")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "All records deleted")
    })
    @DeleteMapping
    public ResponseEntity<Void> deleteAll() {
        log.debug("REST request to delete all Vendor records");
        service.deleteAll();
        return ResponseEntity.noContent().build();
    }
}