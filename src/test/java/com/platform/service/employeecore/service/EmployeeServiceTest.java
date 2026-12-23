package com.platform.service.employeecore.service;

import com.platform.service.employeecore.domain.Employee;
import com.platform.service.employeecore.dto.EmployeeCreateRequest;
import com.platform.service.employeecore.dto.EmployeeUpdateRequest;
import com.platform.service.employeecore.dto.EmployeeResponse;
import com.platform.service.employeecore.exception.ResourceNotFoundException;
import com.platform.service.employeecore.repository.EmployeeRepository;
import java.math.BigDecimal;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EmployeeServiceTest {

    @Mock
    private EmployeeRepository repository;

    private EmployeeService service;

    @BeforeEach
    void setUp() {
        service = new EmployeeService(repository);
    }

    @Test
    void findAllReturnsMappedPage() {
        Employee entity = new Employee();
        PageRequest pageable = PageRequest.of(0, 10);
        when(repository.findAll(pageable)).thenReturn(new PageImpl<>(List.of(entity)));
        Page<EmployeeResponse> page = service.findAll(pageable);
        assertThat(page.getTotalElements()).isEqualTo(1);
        verify(repository).findAll(pageable);
    }

    @Test
    void findByIdWhenPresentReturnsResponse() {
        Long id = 1L;
        Employee entity = new Employee();
        when(repository.findById(id)).thenReturn(Optional.of(entity));
        EmployeeResponse response = service.findById(id);
        assertThat(response).isNotNull();
        verify(repository).findById(id);
    }

    @Test
    void findByIdWhenMissingThrowsResourceNotFoundException() {
        Long id = 1L;
        when(repository.findById(id)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.findById(id))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void createPersistsAndReturnsMappedResponse() {
        EmployeeCreateRequest req = new EmployeeCreateRequest("test-employeeCode", 1L, "test-email", new BigDecimal("999999999999.99"), "test-status", Boolean.TRUE);
        Employee saved = new Employee();
        when(repository.save(any(Employee.class))).thenReturn(saved);
        EmployeeResponse response = service.create(req);
        assertThat(response).isNotNull();
        verify(repository).save(any(Employee.class));
    }

    @Test
    void updateWhenPresentUpdatesAndReturnsResponse() {
        Long id = 1L;
        EmployeeUpdateRequest req = new EmployeeUpdateRequest(1L, "test-employeeCode-updated", 1L, "test-email-updated", new BigDecimal("999999999999.99"), "test-status-updated", Boolean.TRUE);
        Employee existing = new Employee();
        when(repository.findById(id)).thenReturn(Optional.of(existing));
        when(repository.save(any(Employee.class))).thenReturn(existing);
        EmployeeResponse response = service.update(id, req);
        assertThat(response).isNotNull();
        verify(repository).save(existing);
    }

    @Test
    void updateWhenMissingThrowsResourceNotFoundException() {
        Long id = 1L;
        EmployeeUpdateRequest req = new EmployeeUpdateRequest(1L, "test-employeeCode-updated", 1L, "test-email-updated", new BigDecimal("999999999999.99"), "test-status-updated", Boolean.TRUE);
        when(repository.findById(id)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.update(id, req))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void deleteWhenPresentDeletesEntity() {
        Long id = 1L;
        when(repository.existsById(id)).thenReturn(true);
        service.delete(id);
        verify(repository).deleteById(id);
    }

    @Test
    void deleteWhenMissingThrowsResourceNotFoundException() {
        Long id = 1L;
        when(repository.existsById(id)).thenReturn(false);
        assertThatThrownBy(() -> service.delete(id))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void deleteAllRemovesAllEntities() {
        service.deleteAll();
        verify(repository).deleteAll();
    }
}