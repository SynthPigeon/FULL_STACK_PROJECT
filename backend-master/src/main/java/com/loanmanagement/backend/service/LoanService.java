package com.loanmanagement.backend.service;

import com.loanmanagement.backend.model.Loan;
import com.loanmanagement.backend.repository.LoanRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class LoanService {

    private final LoanRepository loanRepository;

    public LoanService(LoanRepository loanRepository) {
        this.loanRepository = loanRepository;
    }

    // Get all loans
    public List<Loan> getAllLoans() {
        return loanRepository.findAll();
    }

    // Get loan by ID
    public Optional<Loan> getLoanById(Long id) {
        return loanRepository.findById(id);
    }

    // Add a new loan
    public Loan addLoan(Loan loan) {
        return loanRepository.save(loan);
    }

    // Update an existing loan
    public Loan updateLoan(Long id, Loan updatedLoan) {
        return loanRepository.findById(id).map(loan -> {
            loan.setBorrowerName(updatedLoan.getBorrowerName());
            loan.setAmount(updatedLoan.getAmount());
            loan.setStatus(updatedLoan.getStatus());
            return loanRepository.save(loan);
        }).orElseThrow(() -> new RuntimeException("Loan not found with id " + id));
    }

    // Delete loan by ID
    public void deleteLoan(Long id) {
        loanRepository.deleteById(id);
    }
}
