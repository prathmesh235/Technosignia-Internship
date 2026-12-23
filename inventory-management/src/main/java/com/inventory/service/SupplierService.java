
package com.inventory.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.inventory.dto.SupplierRequestDTO;
import com.inventory.dto.SupplierResponseDTO;
import com.inventory.entity.Supplier;
import com.inventory.repository.ProductRepository;
import com.inventory.repository.SupplierRepository;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class SupplierService {

    private final SupplierRepository supplierRepository;
    private final ProductRepository productRepository;

    // Create Supplier
    public SupplierResponseDTO createSupplier(SupplierRequestDTO request) {

        String email = normalizeEmail(request.getEmail());

        if (email != null && supplierRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                    "Supplier email already exists: " + email);
        }

        Supplier supplier = new Supplier();

        supplier.setName(request.getName().trim());
        supplier.setEmail(email);
        supplier.setPhone(request.getPhone());
        supplier.setAddress(request.getAddress());

        return mapToResponse(supplierRepository.save(supplier));
    }

    // Get All Suppliers
    @Transactional(readOnly = true)
    public List<SupplierResponseDTO> getAllSuppliers() {

        return supplierRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get Supplier By ID
    @Transactional(readOnly = true)
    public SupplierResponseDTO getSupplierById(Long id) {

        Supplier supplier = supplierRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Supplier not found with ID: " + id));

        return mapToResponse(supplier);
    }

    // Update Supplier
    public SupplierResponseDTO updateSupplier(
            Long id, SupplierRequestDTO request) {

        Supplier supplier = supplierRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Supplier not found with ID: " + id));

        String email = normalizeEmail(request.getEmail());

        if (email != null) {
            supplierRepository.findByEmail(email)
                    .filter(existing -> !existing.getId().equals(id))
                    .ifPresent(existing -> {
                        throw new IllegalArgumentException(
                                "Supplier email already exists: " + email);
                    });
        }

        supplier.setName(request.getName().trim());
        supplier.setEmail(email);
        supplier.setPhone(request.getPhone());
        supplier.setAddress(request.getAddress());

        return mapToResponse(supplierRepository.save(supplier));
    }

    // Delete Supplier
    public void deleteSupplier(Long id) {

        Supplier supplier = supplierRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Supplier not found with ID: " + id));

        if (productRepository.existsBySupplier_Id(id)) {
            throw new IllegalArgumentException(
                    "Cannot delete supplier because products are associated with it");
        }

        supplierRepository.delete(supplier);
    }

    // Normalize Email
    private String normalizeEmail(String email) {

        if (email == null || email.isBlank()) {
            return null;
        }

        return email.trim().toLowerCase();
    }

    // Convert Entity to Response DTO
    private SupplierResponseDTO mapToResponse(Supplier supplier) {

        SupplierResponseDTO response = new SupplierResponseDTO();

        response.setId(supplier.getId());
        response.setName(supplier.getName());
        response.setEmail(supplier.getEmail());
        response.setPhone(supplier.getPhone());
        response.setAddress(supplier.getAddress());
        response.setCreatedAt(supplier.getCreatedAt());

        return response;
    }
}
