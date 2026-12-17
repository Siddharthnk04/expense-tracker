package com.expensetracker.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.expensetracker.backend.entity.Category;
import com.expensetracker.backend.entity.Expense;
import com.expensetracker.backend.entity.User;
import com.expensetracker.backend.repository.CategoryRepository;
import com.expensetracker.backend.repository.ExpenseRepository;
import com.expensetracker.backend.repository.UserRepository;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;

    public ExpenseService(
            ExpenseRepository expenseRepository,
            CategoryRepository categoryRepository,
            UserRepository userRepository) {
        this.expenseRepository = expenseRepository;
        this.categoryRepository = categoryRepository;
        this.userRepository = userRepository;
    }

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    public List<Expense> getAllExpenses(String userEmail) {
        User user = getUserByEmail(userEmail);
        return expenseRepository.findByUserIdOrderByExpenseDateDesc(user.getId());
    }

    public List<Expense> getExpensesByCategory(Long categoryId, String userEmail) {
        User user = getUserByEmail(userEmail);
        return expenseRepository.findByUserIdAndCategoryIdOrderByExpenseDateDesc(user.getId(), categoryId);
    }

    public Expense createExpense(Expense expense, Long categoryId, String userEmail) {
        User user = getUserByEmail(userEmail);
        Category category = categoryRepository.findByIdAndUserId(categoryId, user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Category not found with id: " + categoryId));

        expense.setCategory(category);
        expense.setUser(user);
        return expenseRepository.save(expense);
    }

    public Expense updateExpense(Long id, Expense updatedDetails, Long categoryId, String userEmail) {
        User user = getUserByEmail(userEmail);
        Expense existing = expenseRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Expense not found with id: " + id));

        Category category = categoryRepository.findByIdAndUserId(categoryId, user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Category not found with id: " + categoryId));

        existing.setTitle(updatedDetails.getTitle());
        existing.setAmount(updatedDetails.getAmount());
        existing.setExpenseDate(updatedDetails.getExpenseDate());
        existing.setNotes(updatedDetails.getNotes());
        existing.setCategory(category);

        return expenseRepository.save(existing);
    }

    public void deleteExpense(Long id, String userEmail) {
        User user = getUserByEmail(userEmail);
        Expense expense = expenseRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Expense not found with id: " + id));
        expenseRepository.delete(expense);
    }

    public List<ExpenseRepository.CategorySummary> getCategorySummary(String userEmail) {
        User user = getUserByEmail(userEmail);
        return expenseRepository.getCategorySummaryByUserId(user.getId());
    }
}
