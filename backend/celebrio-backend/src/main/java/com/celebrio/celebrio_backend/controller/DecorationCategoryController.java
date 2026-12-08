
package com.celebrio.celebrio_backend.controller;

import com.celebrio.celebrio_backend.entity.DecorationCategory;
import com.celebrio.celebrio_backend.service.DecorationCategoryService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/decoration-categories")
@CrossOrigin(origins = "http://localhost:5173")
public class DecorationCategoryController {

    private final DecorationCategoryService service;

    public DecorationCategoryController(DecorationCategoryService service) {
        this.service = service;
    }

    // Get all categories
    @GetMapping
    public List<DecorationCategory> getAllCategories() {
        return service.getAllCategories();
    }

    // Get category by ID
    @GetMapping("/{id}")
    public DecorationCategory getCategoryById(@PathVariable Long id) {
        return service.getCategoryById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
    }

    // Add a new category
    @PostMapping
    public DecorationCategory addCategory(@RequestBody DecorationCategory category) {
        return service.saveCategory(category);
    }

    // Update a category
    @PutMapping("/{id}")
    public DecorationCategory updateCategory(
            @PathVariable Long id,
            @RequestBody DecorationCategory category) {

        DecorationCategory existing = service.getCategoryById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        existing.setName(category.getName());
        existing.setDescription(category.getDescription());
        existing.setImageUrl(category.getImageUrl());

        return service.saveCategory(existing);
    }

    // Delete a category
    @DeleteMapping("/{id}")
    public void deleteCategory(@PathVariable Long id) {
        service.deleteCategory(id);
    }
}
