package com.inventory.dto;

import java.time.LocalDateTime;

import com.inventory.entity.StockMovementType;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StockMovementResponseDTO {

    private Long id;
    private Long productId;
    private String productName;
    private Integer quantity;
    private StockMovementType movementType;
    private String remarks;
    private LocalDateTime createdAt;
}