package com.platform.service.vendormanagement.repository;

import com.platform.service.vendormanagement.domain.Vendor;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for {@link Vendor} persistence operations.
 */
@Repository
public interface VendorRepository extends JpaRepository<Vendor, Long> {

}