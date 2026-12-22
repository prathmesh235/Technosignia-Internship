package com.inventory.service;

import java.math.BigDecimal;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.inventory.dto.DashboardResponseDTO;
import com.inventory.repository.CategoryRepository;
import com.inventory.repository.ProductRepository;
import com.inventory.repository.SupplierRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;

    @Transactional(readOnly = true)
    public DashboardResponseDTO getDashboardSummary() {

        DashboardResponseDTO response = new DashboardResponseDTO();

        // Total Products
        response.setTotalProducts(productRepository.count());

        // Total Categories
        response.setTotalCategories(categoryRepository.count());

        // Total Suppliers
        response.setTotalSuppliers(supplierRepository.count());

        // Total Stock Quantity
        response.setTotalStockQuantity(
                productRepository.getTotalStockQuantity());

        // Low Stock Products
        response.setLowStockProducts(
                productRepository.countLowStockProducts());

        // Out of Stock Products
        response.setOutOfStockProducts(
                productRepository.countOutOfStockProducts());

        // Total Inventory Value
        BigDecimal inventoryValue =
                productRepository.getTotalInventoryValue();

        response.setTotalInventoryValue(inventoryValue);

        return response;
    }
}