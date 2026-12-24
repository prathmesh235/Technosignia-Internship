package com.inventory.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.inventory.entity.StockMovement;
import com.inventory.entity.StockMovementType;

public interface StockMovementRepository extends JpaRepository<StockMovement, Long> {

    List<StockMovement> findByProduct_Id(Long productId);

    List<StockMovement> findByMovementType(StockMovementType movementType);

    List<StockMovement> findAllByOrderByCreatedAtDesc();

    List<StockMovement> findByProduct_IdOrderByCreatedAtDesc(Long productId);
}
