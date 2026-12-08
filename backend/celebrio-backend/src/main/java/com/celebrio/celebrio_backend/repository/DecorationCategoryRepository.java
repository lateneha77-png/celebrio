package com.celebrio.celebrio_backend.repository;

import com.celebrio.celebrio_backend.entity.DecorationCategory;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DecorationCategoryRepository
        extends JpaRepository<DecorationCategory, Long> {
}
