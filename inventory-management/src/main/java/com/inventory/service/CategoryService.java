
package com.inventory.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.inventory.dto.CategoryRequestDTO;
import com.inventory.dto.CategoryResponseDTO;
import com.inventory.entity.Category;
import com.inventory.repository.CategoryRepository;
import com.inventory.repository.ProductRepository;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    // Create Category
    @Transactional
    public CategoryResponseDTO createCategory(CategoryRequestDTO request) {

        String name = request.getName().trim();

        if (categoryRepository.existsByName(name)) {
            throw new IllegalArgumentException(
                    "Category already exists: " + name);
        }

        Category category = new Category();

        category.setName(name);
        category.setDescription(request.getDescription());

        return mapToResponse(categoryRepository.save(category));
    }

    // Get All Categories
    @Transactional(readOnly = true)
    public List<CategoryResponseDTO> getAllCategories() {

        return categoryRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Get Category By ID
    @Transactional(readOnly = true)
    public CategoryResponseDTO getCategoryById(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Category not found with ID: " + id));

        return mapToResponse(category);
    }

    // Update Category
    @Transactional
    public CategoryResponseDTO updateCategory(
            Long id, CategoryRequestDTO request) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Category not found with ID: " + id));

        String name = request.getName().trim();

        categoryRepository.findByName(name)
                .filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> {
                    throw new IllegalArgumentException(
                            "Category already exists: " + name);
                });

        category.setName(name);
        category.setDescription(request.getDescription());

        return mapToResponse(categoryRepository.save(category));
    }

    // Delete Category
    @Transactional
    public void deleteCategory(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(
                        "Category not found with ID: " + id));

        boolean categoryInUse =
                productRepository.existsByCategory_Id(id);

        if (categoryInUse) {
            throw new IllegalArgumentException(
                    "Cannot delete category because products are using it");
        }

        categoryRepository.delete(category);
    }

    // Convert Entity to Response DTO
    private CategoryResponseDTO mapToResponse(Category category) {

        CategoryResponseDTO response = new CategoryResponseDTO();

        response.setId(category.getId());
        response.setName(category.getName());
        response.setDescription(category.getDescription());
        response.setCreatedAt(category.getCreatedAt());

        return response;
    }
}
