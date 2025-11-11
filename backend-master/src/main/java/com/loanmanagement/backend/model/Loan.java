package com.loanmanagement.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "loans")
public class Loan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String borrowerName;
    private Double amount;
    private String status;

    // Constructors
    public Loan() {}

    public Loan(String borrowerName, Double amount, String status) {
        this.borrowerName = borrowerName;
        this.amount = amount;
        this.status = status;
    }

    // Getters and setters
    public Long getId() {
        return id;
    }

    public String getBorrowerName() {
        return borrowerName;
    }


    public String getStatus() {
        return status;
    }

    public Double getAmount() {
        return amount;
    }
    public void setBorrowerName(String borrowerName) {
        this.borrowerName = borrowerName;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
