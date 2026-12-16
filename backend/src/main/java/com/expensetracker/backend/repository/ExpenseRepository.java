package com.expensetracker.backend.repository;

import com.expensetracker.backend.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.math.BigDecimal;

public interface ExpenseRepository extends JpaRepository<Expense, Long>{
    List<Expense> findAllByOrderByExpenseDateDesc();

    List<Expense> findByCategoryId(long categoryId);

    interface CategorySummary {
        String getCategoryName();
        BigDecimal getTotalSpent();
    }

    @Query("SELECT c.name AS categoryName, COALESCE(SUM(e.amount), 0) AS totalSpent "
            + "FROM Category c LEFT JOIN Expense e ON e.category.id = c.id " +
           "GROUP BY c.id, c.name")
    List<CategorySummary> getCategorySummary();
    
}
