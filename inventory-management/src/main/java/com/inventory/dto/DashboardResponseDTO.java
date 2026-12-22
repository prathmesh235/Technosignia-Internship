package com.inventory.dto;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DashboardResponseDTO {

    private Long totalProducts;

    private Long totalCategories;

    private Long totalSuppliers;

    private Long totalStockQuantity;

    private Long lowStockProducts;

    private Long outOfStockProducts;

    private BigDecimal totalInventoryValue;
}