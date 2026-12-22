package com.platform.service.vendormanagement.web;

import com.platform.service.vendormanagement.domain.PurchaseOrder;
import com.platform.service.vendormanagement.dto.PurchaseOrderCreateRequest;
import com.platform.service.vendormanagement.dto.PurchaseOrderMapper;
import com.platform.service.vendormanagement.dto.PurchaseOrderResponse;
import com.platform.service.vendormanagement.service.PurchaseOrderService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST controller for managing {@link PurchaseOrder} entities.
 */
@RestController
@RequestMapping("/api/v1/purchase-orders")
@Validated
public class PurchaseOrderController {

    private final PurchaseOrderService purchaseOrderService;

    public PurchaseOrderController(PurchaseOrderService purchaseOrderService) {
        this.purchaseOrderService = purchaseOrderService;
    }

    @GetMapping
    public List<PurchaseOrderResponse> listAll() {
        List<PurchaseOrder> entities = purchaseOrderService.findAll();
        return entities.stream()
                .map(PurchaseOrderMapper::toResponse)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public PurchaseOrderResponse getById(@PathVariable("id") UUID id) {
        PurchaseOrder entity = purchaseOrderService.findById(id);
        return PurchaseOrderMapper.toResponse(entity);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PurchaseOrderResponse create(@Valid @RequestBody PurchaseOrderCreateRequest request) {
        PurchaseOrder entity = purchaseOrderService.create(request);
        return PurchaseOrderMapper.toResponse(entity);
    }

    @PutMapping("/{id}")
    public PurchaseOrderResponse update(@PathVariable("id") UUID id, @Valid @RequestBody PurchaseOrderCreateRequest request) {
        PurchaseOrder entity = purchaseOrderService.update(id, request);
        return PurchaseOrderMapper.toResponse(entity);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("id") UUID id) {
        purchaseOrderService.delete(id);
    }

}