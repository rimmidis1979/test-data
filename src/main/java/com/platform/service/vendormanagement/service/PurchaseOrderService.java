package com.platform.service.vendormanagement.service;

import com.platform.service.vendormanagement.domain.PurchaseOrder;
import com.platform.service.vendormanagement.dto.PurchaseOrderCreateRequest;
import com.platform.service.vendormanagement.exception.ResourceNotFoundException;
import com.platform.service.vendormanagement.repository.PurchaseOrderRepository;
import com.platform.service.vendormanagement.dto.PurchaseOrderMapper;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Service layer for {@link PurchaseOrder} business logic.
 */
@Service
@Transactional(readOnly = true)
public class PurchaseOrderService {

    private final PurchaseOrderRepository purchaseOrderRepository;

    public PurchaseOrderService(PurchaseOrderRepository purchaseOrderRepository) {
        this.purchaseOrderRepository = purchaseOrderRepository;
    }

    public List<PurchaseOrder> findAll() {
        return purchaseOrderRepository.findAll();
    }

    public PurchaseOrder findById(UUID id) {
        return purchaseOrderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("PurchaseOrder not found with id: " + id));
    }

    @Transactional
    public PurchaseOrder create(PurchaseOrderCreateRequest request) {
        PurchaseOrder entity = PurchaseOrderMapper.toEntity(request);
        return purchaseOrderRepository.save(entity);
    }

    @Transactional
    public PurchaseOrder update(UUID id, PurchaseOrderCreateRequest request) {
        PurchaseOrder existing = findById(id);
        existing.setOrderNumber(request.orderNumber());
        existing.setTotalAmount(request.totalAmount());
        existing.setStatus(request.status());
        return purchaseOrderRepository.save(existing);
    }

    @Transactional
    public void delete(UUID id) {
        PurchaseOrder existing = findById(id);
        purchaseOrderRepository.delete(existing);
    }

}