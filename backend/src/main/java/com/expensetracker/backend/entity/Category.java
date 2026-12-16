package com.expensetracker.backend.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "categories")
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(nullable = false, unique = true, length = 30)
    private String name;

    @Column(name = "monthly_budget", precision = 10, scale = 2)
    private BigDecimal monthlybudget;

    public Category() {}

    public long getId() {
        return id;
    }
    public void setId(long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }

    public BigDecimal getMonthlyBudget() {
        return monthlybudget;
    }
    public void setMonthlyBudget(BigDecimal monthlyBudget) {
        this.monthlybudget = monthlyBudget;
    } 
}
