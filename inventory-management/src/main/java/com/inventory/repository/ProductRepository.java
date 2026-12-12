
package com.inventory.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.inventory.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

    Optional<Product> findBySku(String sku);

    List<Product> findByNameContainingIgnoreCase(String name);

    List<Product> findByCategory_Id(Long categoryId);

    List<Product> findBySupplier_Id(Long supplierId);

    List<Product> findByQuantityLessThanEqual(Integer quantity);

    boolean existsBySku(String sku);
}
