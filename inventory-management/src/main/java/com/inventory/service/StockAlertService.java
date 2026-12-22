package com.inventory.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.inventory.dto.StockAlertResponseDTO;
import com.inventory.entity.Product;
import com.inventory.repository.ProductRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StockAlertService {

    private final ProductRepository productRepository;

    // Get Low Stock Products
    @Transactional(readOnly = true)
    public List<StockAlertResponseDTO> getLowStockProducts() {

        return productRepository.findLowStockProducts()
                .stream()
                .map(product -> mapToResponse(product, "LOW_STOCK"))
                .toList();
    }

    // Get Out of Stock Products
    @Transactional(readOnly = true)
    public List<StockAlertResponseDTO> getOutOfStockProducts() {

        return productRepository.findByQuantity(0)
                .stream()
                .map(product -> mapToResponse(product, "OUT_OF_STOCK"))
                .toList();
    }

    // Convert Product Entity to Response DTO
    private StockAlertResponseDTO mapToResponse(
            Product product, String stockStatus) {

        StockAlertResponseDTO response =
                new StockAlertResponseDTO();

        response.setProductId(product.getId());
        response.setProductName(product.getName());
        response.setSku(product.getSku());
        response.setAvailableQuantity(product.getQuantity());
        response.setMinimumStock(product.getMinimumStock());
        response.setPrice(product.getPrice());
        response.setStockStatus(stockStatus);

        return response;
    }
}