package com.platform.service.vendormanagement.service;

import com.platform.service.vendormanagement.domain.Vendor;
import com.platform.service.vendormanagement.dto.VendorCreateRequest;
import com.platform.service.vendormanagement.dto.VendorUpdateRequest;
import com.platform.service.vendormanagement.dto.VendorResponse;
import com.platform.service.vendormanagement.dto.VendorMapper;
import com.platform.service.vendormanagement.exception.ResourceNotFoundException;
import com.platform.service.vendormanagement.repository.VendorRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Service for managing {@link Vendor}.
 */
@Slf4j
@Service
@Transactional(readOnly = true)
public class VendorService {

    private final VendorRepository repository;

    public VendorService(VendorRepository repository) {
        this.repository = repository;
    }

    public Page<VendorResponse> findAll(Pageable pageable) {
        log.debug("Request to get all Vendors by page: {}", pageable);
        return repository.findAll(pageable).map(VendorMapper::toResponse);
    }

    public VendorResponse findById(Long id) {
        log.debug("Request to get Vendor : {}", id);
        return repository.findById(id)
                .map(VendorMapper::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Vendor not found with id: " + id));
    }

    @Transactional
    public VendorResponse create(VendorCreateRequest request) {
        log.debug("Request to create Vendor : {}", request);
        Vendor entity = VendorMapper.toEntity(request);
        Vendor saved = repository.save(entity);
        return VendorMapper.toResponse(saved);
    }

    @Transactional
    public VendorResponse update(Long id, VendorUpdateRequest request) {
        log.debug("Request to update Vendor : {}, {}", id, request);
        Vendor existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vendor not found with id: " + id));
        VendorMapper.updateEntityFromRequest(request, existing);
        Vendor updated = repository.save(existing);
        return VendorMapper.toResponse(updated);
    }

    @Transactional
    public void delete(Long id) {
        log.debug("Request to delete Vendor : {}", id);
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Vendor not found with id: " + id);
        }
        repository.deleteById(id);
    }

    @Transactional
    public void deleteAll() {
        log.debug("Request to delete all Vendor records");
        repository.deleteAll();
    }
}