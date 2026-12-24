package com.inventory.service;

import java.util.List;
import java.util.Locale;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.inventory.dto.StockMovementRequestDTO;
import com.inventory.dto.StockMovementResponseDTO;
import com.inventory.entity.Product;
import com.inventory.entity.StockMovement;
import com.inventory.entity.StockMovementType;
import com.inventory.repository.ProductRepository;
import com.inventory.repository.StockMovementRepository;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StockMovementService {

    private final StockMovementRepository stockMovementRepository;
    private final ProductRepository productRepository;

    // Create Stock Movement
    @Transactional
    public StockMovementResponseDTO createStockMovement(
            StockMovementRequestDTO request) {

        if (request.getQuantity() == null || request.getQuantity() <= 0) {
            throw new IllegalArgumentException(
                    "Quantity must be greater than zero");
        }

        Product product = productRepository.findByIdForUpdate(request.getProductId())
                .orElseThrow(() -> new EntityNotFoundException(
                        "Product not found with ID: " + request.getProductId()));

        StockMovementType movementType;

        try {
            movementType = StockMovementType.valueOf(
                    request.getMovementType().trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException | NullPointerException e) {
            throw new IllegalArgumentException(
                    "Invalid movement type. Use STOCK_IN or STOCK_OUT");
        }

        int currentQuantity = product.getQuantity();
        int movementQuantity = request.getQuantity();

        // Stock IN
        if (movementType == StockMovementType.STOCK_IN) {
            product.setQuantity(Math.addExact(
                    currentQuantity, movementQuantity));
        }

        // Stock OUT
        else if (movementType == StockMovementType.STOCK_OUT) {

            if (currentQuantity < movementQuantity) {
                throw new IllegalArgumentException(
                        "Insufficient stock. Available quantity: "
                                + currentQuantity);
            }

            product.setQuantity(currentQuantity - movementQuantity);
        }

        // Save updated product quantity
        productRepository.save(product);

        // Create stock movement history
        StockMovement movement = new StockMovement();

        movement.setProduct(product);
        movement.setQuantity(movementQuantity);
        movement.setMovementType(movementType);
        movement.setRemarks(request.getRemarks());

        StockMovement savedMovement =
                stockMovementRepository.save(movement);

        return mapToResponse(savedMovement);
    }

    // Get All Stock Movements
    @Transactional(readOnly = true)
    public List<StockMovementResponseDTO> getAllStockMovements() {

        return stockMovementRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get Stock History By Product ID
    @Transactional(readOnly = true)
    public List<StockMovementResponseDTO> getStockHistoryByProductId(
            Long productId) {

        if (!productRepository.existsById(productId)) {
            throw new EntityNotFoundException(
                    "Product not found with ID: " + productId);
        }

        return stockMovementRepository
                .findByProduct_IdOrderByCreatedAtDesc(productId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Convert Entity to Response DTO
    private StockMovementResponseDTO mapToResponse(
            StockMovement movement) {

        StockMovementResponseDTO response =
                new StockMovementResponseDTO();

        response.setId(movement.getId());
        response.setProductId(movement.getProduct().getId());
        response.setProductName(movement.getProduct().getName());
        response.setQuantity(movement.getQuantity());
        response.setMovementType(movement.getMovementType());
        response.setRemarks(movement.getRemarks());
        response.setCreatedAt(movement.getCreatedAt());

        return response;
    }
}
