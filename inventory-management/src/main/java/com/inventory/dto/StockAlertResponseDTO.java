package com.inventory.dto;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StockAlertResponseDTO {

    private Long productId;

    private String productName;

    private String sku;

    private Integer availableQuantity;

    private Integer minimumStock;

    private BigDecimal price;

    private String stockStatus;
}