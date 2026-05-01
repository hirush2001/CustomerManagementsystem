package com.cms.repository;
import com.cms.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface CustomerRepository extends JpaRepository<Customer, Long> {
	Optional<Customer> findByNic(String nic);
}