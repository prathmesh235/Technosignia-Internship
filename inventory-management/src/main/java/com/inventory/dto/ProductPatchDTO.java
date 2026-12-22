
package com.inventory.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductPatchDTO {

    @Pattern(regexp = ".*\\S.*", message = "Product name cannot be blank")
    @Size(max = 150, message = "Product name cannot exceed 150 characters")
    private String name;

    @Pattern(regexp = ".*\\S.*", message = "SKU cannot be blank")
    @Size(max = 50, message = "SKU cannot exceed 50 characters")
    private String sku;

    @Positive(message = "Price must be greater than zero")
    private BigDecimal price;

    @PositiveOrZero(message = "Quantity cannot be negative")
    private Integer quantity;

    @Min(value = 0, message = "Minimum stock cannot be negative")
    private Integer minimumStock;

    @Positive(message = "Category ID must be positive")
    private Long categoryId;

    @Positive(message = "Supplier ID must be positive")
    private Long supplierId;
}
