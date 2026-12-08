
package com.celebrio.celebrio_backend.service;

import com.celebrio.celebrio_backend.entity.DecorationCategory;
import com.celebrio.celebrio_backend.repository.DecorationCategoryRepository;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DecorationCategoryService {

    private final DecorationCategoryRepository repository;

    public DecorationCategoryService(DecorationCategoryRepository repository) {
        this.repository = repository;
    }

    public List<DecorationCategory> getAllCategories() {
        return repository.findAll();
    }

    public Optional<DecorationCategory> getCategoryById(Long id) {
        return repository.findById(id);
    }

    public DecorationCategory saveCategory(DecorationCategory category) {
        return repository.save(category);
    }

    public void deleteCategory(Long id) {
        repository.deleteById(id);
    }
}

