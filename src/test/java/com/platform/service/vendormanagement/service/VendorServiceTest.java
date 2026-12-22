package com.platform.service.vendormanagement.service;

import com.platform.service.vendormanagement.domain.Vendor;
import com.platform.service.vendormanagement.dto.VendorCreateRequest;
import com.platform.service.vendormanagement.dto.VendorUpdateRequest;
import com.platform.service.vendormanagement.dto.VendorResponse;
import com.platform.service.vendormanagement.exception.ResourceNotFoundException;
import com.platform.service.vendormanagement.repository.VendorRepository;
import java.time.LocalDateTime;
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
class VendorServiceTest {

    @Mock
    private VendorRepository repository;

    private VendorService service;

    @BeforeEach
    void setUp() {
        service = new VendorService(repository);
    }

    @Test
    void findAllReturnsMappedPage() {
        Vendor entity = new Vendor();
        PageRequest pageable = PageRequest.of(0, 10);
        when(repository.findAll(pageable)).thenReturn(new PageImpl<>(List.of(entity)));
        Page<VendorResponse> page = service.findAll(pageable);
        assertThat(page.getTotalElements()).isEqualTo(1);
        verify(repository).findAll(pageable);
    }

    @Test
    void findByIdWhenPresentReturnsResponse() {
        Long id = 1L;
        Vendor entity = new Vendor();
        when(repository.findById(id)).thenReturn(Optional.of(entity));
        VendorResponse response = service.findById(id);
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
        VendorCreateRequest req = new VendorCreateRequest("test-vendorCode", "test-legalName", "test-status", LocalDateTime.now(), Boolean.TRUE, 5);
        Vendor saved = new Vendor();
        when(repository.save(any(Vendor.class))).thenReturn(saved);
        VendorResponse response = service.create(req);
        assertThat(response).isNotNull();
        verify(repository).save(any(Vendor.class));
    }

    @Test
    void updateWhenPresentUpdatesAndReturnsResponse() {
        Long id = 1L;
        VendorUpdateRequest req = new VendorUpdateRequest(1L, "test-vendorCode-updated", "test-legalName-updated", "test-status-updated", LocalDateTime.now(), Boolean.TRUE, 5);
        Vendor existing = new Vendor();
        when(repository.findById(id)).thenReturn(Optional.of(existing));
        when(repository.save(any(Vendor.class))).thenReturn(existing);
        VendorResponse response = service.update(id, req);
        assertThat(response).isNotNull();
        verify(repository).save(existing);
    }

    @Test
    void updateWhenMissingThrowsResourceNotFoundException() {
        Long id = 1L;
        VendorUpdateRequest req = new VendorUpdateRequest(1L, "test-vendorCode-updated", "test-legalName-updated", "test-status-updated", LocalDateTime.now(), Boolean.TRUE, 5);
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