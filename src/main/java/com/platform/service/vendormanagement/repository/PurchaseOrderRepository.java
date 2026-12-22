package com.platform.service.vendormanagement.repository;

import com.platform.service.vendormanagement.domain.PurchaseOrder;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for {@link PurchaseOrder} persistence operations.
 */
@Repository
public interface PurchaseOrderRepository extends JpaRepository<PurchaseOrder, UUID> {

}