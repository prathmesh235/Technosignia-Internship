package com.inventory.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.inventory.dto.StockMovementRequestDTO;
import com.inventory.dto.StockMovementResponseDTO;
import com.inventory.service.StockMovementService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/stock-movements")
@RequiredArgsConstructor
public class StockMovementController {

    private final StockMovementService stockMovementService;

    // Create Stock Movement
    @PostMapping
    public ResponseEntity<StockMovementResponseDTO> createStockMovement(
            @Valid @RequestBody StockMovementRequestDTO request) {

        return new ResponseEntity<>(
                stockMovementService.createStockMovement(request),
                HttpStatus.CREATED);
    }

    // Get All Stock Movements
    @GetMapping
    public ResponseEntity<List<StockMovementResponseDTO>> getAllStockMovements() {

        return ResponseEntity.ok(
                stockMovementService.getAllStockMovements());
    }

    // Get Stock History By Product ID
    @GetMapping("/product/{productId}")
    public ResponseEntity<List<StockMovementResponseDTO>> getStockHistoryByProductId(
            @PathVariable Long productId) {

        return ResponseEntity.ok(
                stockMovementService.getStockHistoryByProductId(productId));
    }
}