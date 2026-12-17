package com.expensetracker.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.expensetracker.backend.entity.Category;
import com.expensetracker.backend.entity.User;
import com.expensetracker.backend.repository.CategoryRepository;
import com.expensetracker.backend.repository.UserRepository;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;

    public CategoryService(CategoryRepository categoryRepository, UserRepository userRepository) {
        this.categoryRepository = categoryRepository;
        this.userRepository = userRepository;
    }

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    public List<Category> getAllCategories(String userEmail) {
        User user = getUserByEmail(userEmail);
        return categoryRepository.findByUserId(user.getId());
    }

    public Category createCategory(Category category, String userEmail) {
        User user = getUserByEmail(userEmail);

        if (categoryRepository.existsByNameIgnoreCaseAndUserId(category.getName().trim(), user.getId())) {
            throw new IllegalArgumentException("Category already exists: " + category.getName());
        }

        category.setName(category.getName().trim());
        category.setUser(user);
        return categoryRepository.save(category);
    }

    public void deleteCategory(Long id, String userEmail) {
        User user = getUserByEmail(userEmail);
        Category category = categoryRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Category not found with id: " + id));
        categoryRepository.delete(category);
    }
}
