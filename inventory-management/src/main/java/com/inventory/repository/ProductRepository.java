package com.inventory.repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import jakarta.persistence.LockModeType;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.inventory.entity.Product;
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    boolean existsBySku(String sku);

    boolean existsBySkuAndIdNot(String sku, Long id);

    boolean existsByCategory_Id(Long categoryId);

    boolean existsBySupplier_Id(Long supplierId);
    // Lock Product Row During Stock Updates
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT p FROM Product p WHERE p.id = :id")
    Optional<Product> findByIdForUpdate(@Param("id") Long id);

    // Total Stock Quantity
    @Query("SELECT COALESCE(SUM(p.quantity), 0) FROM Product p")
    Long getTotalStockQuantity();

    // Low Stock Products Count
    @Query("""
            SELECT COUNT(p)
            FROM Product p
            WHERE p.quantity > 0
            AND p.quantity <= p.minimumStock
            """)
    Long countLowStockProducts();

    // Out of Stock Products Count
    @Query("SELECT COUNT(p) FROM Product p WHERE p.quantity = 0")
    Long countOutOfStockProducts();

    // Total Inventory Value
    @Query("""
            SELECT COALESCE(SUM(p.price * p.quantity), 0)
            FROM Product p
            """)
    BigDecimal getTotalInventoryValue();

    // Get Low Stock Products
    @Query("""
            SELECT p
            FROM Product p
            WHERE p.quantity > 0
            AND p.quantity <= p.minimumStock
            ORDER BY p.quantity ASC
            """)
    List<Product> findLowStockProducts();

    // Get Out of Stock Products
    List<Product> findByQuantity(Integer quantity);

    // Search, Filter and Pagination
    @Query("""
            SELECT p
            FROM Product p
            WHERE
            (:keyword IS NULL OR
             LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR
             LOWER(p.sku) LIKE LOWER(CONCAT('%', :keyword, '%')))
            AND (:categoryId IS NULL OR p.category.id = :categoryId)
            AND (:minPrice IS NULL OR p.price >= :minPrice)
            AND (:maxPrice IS NULL OR p.price <= :maxPrice)
            AND (:stockStatus IS NULL OR
                (:stockStatus = 'OUT_OF_STOCK' AND p.quantity = 0) OR
                (:stockStatus = 'LOW_STOCK' AND p.quantity > 0
                 AND p.quantity <= p.minimumStock) OR
                (:stockStatus = 'IN_STOCK' AND p.quantity > p.minimumStock))
            """)
    Page<Product> searchAndFilterProducts(
            @Param("keyword") String keyword,
            @Param("categoryId") Long categoryId,
            @Param("minPrice") BigDecimal minPrice,
            @Param("maxPrice") BigDecimal maxPrice,
            @Param("stockStatus") String stockStatus,
            Pageable pageable);
}


