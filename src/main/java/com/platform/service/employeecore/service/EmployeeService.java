package com.platform.service.employeecore.service;

import com.platform.service.employeecore.domain.Employee;
import com.platform.service.employeecore.dto.EmployeeCreateRequest;
import com.platform.service.employeecore.dto.EmployeeUpdateRequest;
import com.platform.service.employeecore.dto.EmployeeResponse;
import com.platform.service.employeecore.dto.EmployeeMapper;
import com.platform.service.employeecore.exception.ResourceNotFoundException;
import com.platform.service.employeecore.repository.EmployeeRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Service for managing {@link Employee}.
 */
@Slf4j
@Service
@Transactional(readOnly = true)
public class EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }

    public Page<EmployeeResponse> findAll(Pageable pageable) {
        log.debug("Request to get all Employees by page: {}", pageable);
        return repository.findAll(pageable).map(EmployeeMapper::toResponse);
    }

    public EmployeeResponse findById(Long id) {
        log.debug("Request to get Employee : {}", id);
        return repository.findById(id)
                .map(EmployeeMapper::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
    }

    @Transactional
    public EmployeeResponse create(EmployeeCreateRequest request) {
        log.debug("Request to create Employee : {}", request);
        Employee entity = EmployeeMapper.toEntity(request);
        Employee saved = repository.save(entity);
        return EmployeeMapper.toResponse(saved);
    }

    @Transactional
    public EmployeeResponse update(Long id, EmployeeUpdateRequest request) {
        log.debug("Request to update Employee : {}, {}", id, request);
        Employee existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
        EmployeeMapper.updateEntityFromRequest(request, existing);
        Employee updated = repository.save(existing);
        return EmployeeMapper.toResponse(updated);
    }

    @Transactional
    public void delete(Long id) {
        log.debug("Request to delete Employee : {}", id);
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Employee not found with id: " + id);
        }
        repository.deleteById(id);
    }

    @Transactional
    public void deleteAll() {
        log.debug("Request to delete all Employee records");
        repository.deleteAll();
    }
}