package com.inventory.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.inventory.dto.StockAlertResponseDTO;
import com.inventory.service.StockAlertService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/stock-alerts")
@RequiredArgsConstructor
public class StockAlertController {

    private final StockAlertService stockAlertService;

    // Get Low Stock Products
    @GetMapping("/low-stock")
    public ResponseEntity<List<StockAlertResponseDTO>> getLowStockProducts() {

        return ResponseEntity.ok(
                stockAlertService.getLowStockProducts());
    }

    // Get Out of Stock Products
    @GetMapping("/out-of-stock")
    public ResponseEntity<List<StockAlertResponseDTO>> getOutOfStockProducts() {

        return ResponseEntity.ok(
                stockAlertService.getOutOfStockProducts());
    }
}