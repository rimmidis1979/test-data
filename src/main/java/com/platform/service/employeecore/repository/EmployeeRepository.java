package com.platform.service.employeecore.repository;

import com.platform.service.employeecore.domain.Employee;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for {@link Employee} persistence operations.
 */
@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

}