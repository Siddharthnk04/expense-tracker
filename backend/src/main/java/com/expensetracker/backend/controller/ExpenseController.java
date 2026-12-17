package com.expensetracker.backend.controller;

import com.expensetracker.backend.entity.Expense;
import com.expensetracker.backend.repository.ExpenseRepository;
import com.expensetracker.backend.service.ExpenseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    @GetMapping
    public List<Expense> getExpenses(
            @RequestParam(required = false) Long categoryId,
            Authentication authentication) {
        String email = authentication.getName();
        if (categoryId != null) {
            return expenseService.getExpensesByCategory(categoryId, email);
        }
        return expenseService.getAllExpenses(email);
    }

    @PostMapping
    public ResponseEntity<Expense> createExpense(
            @Valid @RequestBody Expense expense,
            @RequestParam Long categoryId,
            Authentication authentication) {
        Expense saved = expenseService.createExpense(expense, categoryId, authentication.getName());
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public Expense updateExpense(
            @PathVariable Long id,
            @Valid @RequestBody Expense expense,
            @RequestParam Long categoryId,
            Authentication authentication) {
        return expenseService.updateExpense(id, expense, categoryId, authentication.getName());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(
            @PathVariable Long id,
            Authentication authentication) {
        expenseService.deleteExpense(id, authentication.getName());
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/summary")
    public List<ExpenseRepository.CategorySummary> getCategorySummary(Authentication authentication) {
        return expenseService.getCategorySummary(authentication.getName());
    }
}
