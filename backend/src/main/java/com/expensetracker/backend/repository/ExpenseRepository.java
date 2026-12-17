package com.expensetracker.backend.repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.expensetracker.backend.entity.Expense;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByUserIdOrderByExpenseDateDesc(Long userId);

    List<Expense> findByUserIdAndCategoryIdOrderByExpenseDateDesc(Long userId, Long categoryId);

    Optional<Expense> findByIdAndUserId(Long id, Long userId);

    interface CategorySummary {
        Long getCategoryId();
        String getCategoryName();
        BigDecimal getMonthlyBudget();
        BigDecimal getTotalSpent();
    }

    @Query("SELECT c.id AS categoryId, c.name AS categoryName, c.monthlyBudget AS monthlyBudget, COALESCE(SUM(e.amount), 0) AS totalSpent " +
           "FROM Category c LEFT JOIN Expense e ON e.category.id = c.id AND e.user.id = :userId " +
           "WHERE c.user.id = :userId " +
           "GROUP BY c.id, c.name, c.monthlyBudget")
    List<CategorySummary> getCategorySummaryByUserId(@Param("userId") Long userId);
}
