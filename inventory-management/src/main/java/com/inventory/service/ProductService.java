
package com.inventory.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.inventory.dto.ProductPatchDTO;
import com.inventory.dto.ProductRequestDTO;
import com.inventory.dto.ProductResponseDTO;
import com.inventory.entity.Category;
import com.inventory.entity.Product;
import com.inventory.entity.Supplier;
import com.inventory.repository.CategoryRepository;
import com.inventory.repository.ProductRepository;
import com.inventory.repository.SupplierRepository;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;

    // Create Product
    @Transactional
    public ProductResponseDTO createProduct(ProductRequestDTO request) {
String sku = request.getSku().trim();
        String name = request.getName().trim();

        if (productRepository.existsBySku(sku)) {
            throw new IllegalArgumentException(
                    "Product with SKU already exists: " + sku);
        }

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new EntityNotFoundException(
                        "Category not found with ID: " + request.getCategoryId()));

        Supplier supplier = null;

        if (request.getSupplierId() != null) {
            supplier = supplierRepository.findById(request.getSupplierId())
                    .orElseThrow(() -> new EntityNotFoundException(
                            "Supplier not found with ID: " + request.getSupplierId()));
        }

        Product product = new Product();

        product.setName(name);
        product.setSku(sku);
        product.setPrice(request.getPrice());
        product.setQuantity(request.getQuantity());
        product.setMinimumStock(request.getMinimumStock());
        product.setCategory(category);
        product.setSupplier(supplier);

        return mapToResponse(productRepository.save(product));
    }

    // Get All Products
    @Transactional(readOnly = true)
    public List<ProductResponseDTO> getAllProducts() {

        return productRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Search, Filter and Pagination
    @Transactional(readOnly = true)
    public Page<ProductResponseDTO> searchAndFilterProducts(
            String keyword,
            Long categoryId,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            String stockStatus,
            Pageable pageable) {

        if (minPrice != null && maxPrice != null
                && minPrice.compareTo(maxPrice) > 0) {

            throw new IllegalArgumentException(
                    "Minimum price cannot be greater than maximum price");
        }

        if (stockStatus != null) {

            stockStatus = stockStatus.trim().toUpperCase();

            if (!List.of("IN_STOCK", "LOW_STOCK", "OUT_OF_STOCK")
                    .contains(stockStatus)) {

                throw new IllegalArgumentException(
                        "Invalid stock status. Use IN_STOCK, LOW_STOCK or OUT_OF_STOCK");
            }
        }

        if (keyword != null && keyword.isBlank()) {
            keyword = null;
        }

        return productRepository.searchAndFilterProducts(
                keyword,
                categoryId,
                minPrice,
                maxPrice,
                stockStatus,
                pageable)
                .map(this::mapToResponse);
    }

    // Get Product By ID
    @Transactional(readOnly = true)
    public ProductResponseDTO getProductById(Long id) {

        Product product = productRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Product not found with ID: " + id));

        return mapToResponse(product);
    }

    // Full Update Product using PUT
    @Transactional
    public ProductResponseDTO updateProduct(Long id, ProductRequestDTO request) {

        Product product = productRepository.findByIdForUpdate(id)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Product not found with ID: " + id));

        if (!request.getQuantity().equals(product.getQuantity())) {
            throw new IllegalArgumentException(
                    "Product quantity cannot be changed using PUT. Use Stock Movement API.");
        }

        String sku = request.getSku().trim();
        String name = request.getName().trim();

        if (productRepository.existsBySkuAndIdNot(sku, id)) {
            throw new IllegalArgumentException(
                    "Product with SKU already exists: " + sku);
        }

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new EntityNotFoundException(
                        "Category not found with ID: " + request.getCategoryId()));

        Supplier supplier = null;

        if (request.getSupplierId() != null) {
            supplier = supplierRepository.findById(request.getSupplierId())
                    .orElseThrow(() -> new EntityNotFoundException(
                            "Supplier not found with ID: " + request.getSupplierId()));
        }

        product.setName(name);
        product.setSku(sku);
        product.setPrice(request.getPrice());
        product.setMinimumStock(request.getMinimumStock());
        product.setCategory(category);
        product.setSupplier(supplier);

        return mapToResponse(productRepository.save(product));
    }

    // Partial Update Product using PATCH
    @Transactional
    public ProductResponseDTO patchProduct(Long id, ProductPatchDTO request) {

        Product product = productRepository.findByIdForUpdate(id)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Product not found with ID: " + id));

        if (request.getQuantity() != null) {
            throw new IllegalArgumentException(
                    "Product quantity cannot be changed using PATCH. Use Stock Movement API.");
        }

        if (request.getName() != null) {
            String name = request.getName().trim();

            if (name.isEmpty()) {
                throw new IllegalArgumentException(
                        "Product name cannot be blank");
            }

            product.setName(name);
        }

        if (request.getSku() != null) {

        String sku = request.getSku().trim();

            if (sku.isEmpty()) {
                throw new IllegalArgumentException(
                        "SKU cannot be blank");
            }

            if (productRepository.existsBySkuAndIdNot(sku, id)) {
                throw new IllegalArgumentException(
                        "Product with SKU already exists: " + sku);
            }

            product.setSku(sku);
        }

        if (request.getPrice() != null) {
            product.setPrice(request.getPrice());
        }
if (request.getMinimumStock() != null) {
            product.setMinimumStock(request.getMinimumStock());
        }

        if (request.getCategoryId() != null) {

            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new EntityNotFoundException(
                            "Category not found with ID: " + request.getCategoryId()));

            product.setCategory(category);
        }

        if (request.getSupplierId() != null) {

            Supplier supplier = supplierRepository.findById(request.getSupplierId())
                    .orElseThrow(() -> new EntityNotFoundException(
                            "Supplier not found with ID: " + request.getSupplierId()));

            product.setSupplier(supplier);
        }

        // Flush changes before creating response DTO
        return mapToResponse(productRepository.saveAndFlush(product));
    }

    // Delete Product By ID
    @Transactional
    public void deleteProduct(Long id) {

        Product product = productRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Product not found with ID: " + id));

        productRepository.delete(product);
    }

    // Convert Entity to Response DTO
    private ProductResponseDTO mapToResponse(Product product) {

        ProductResponseDTO response = new ProductResponseDTO();

        response.setId(product.getId());
        response.setName(product.getName());
        response.setSku(product.getSku());
        response.setPrice(product.getPrice());
        response.setQuantity(product.getQuantity());
        response.setMinimumStock(product.getMinimumStock());

        response.setCategoryId(product.getCategory().getId());
        response.setCategoryName(product.getCategory().getName());

        if (product.getSupplier() != null) {
            response.setSupplierId(product.getSupplier().getId());
            response.setSupplierName(product.getSupplier().getName());
        }

        response.setCreatedAt(product.getCreatedAt());
        response.setUpdatedAt(product.getUpdatedAt());

        return response;
    }
}
