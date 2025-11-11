package com.loanmanagement.backend.controller;

import com.loanmanagement.backend.model.Loan;
import com.loanmanagement.backend.repository.LoanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/loans")
@CrossOrigin(origins = "http://localhost:8081")
public class LoanController {

    @Autowired
    private LoanRepository loanRepository;

    // Get all loans
    @GetMapping
    public List<Loan> getAllLoans() {
        return loanRepository.findAll();
    }
    @PostMapping
    public Loan createLoan(@RequestBody Loan loan) {
        return loanRepository.save(loan);
    }

//
//    // Add a new loan
//    @PostMapping
//    public Loan addLoan(@RequestBody Loan loan) {
//        return loanRepository.save(loan);
//    }

    // Update an existing loan
    @PutMapping("/{id}")
    public Loan updateLoan(@PathVariable Long id, @RequestBody Loan updatedLoan) {
        Optional<Loan> optionalLoan = loanRepository.findById(id);
        if (optionalLoan.isPresent()) {
            Loan existingLoan = optionalLoan.get();
            existingLoan.setBorrowerName(updatedLoan.getBorrowerName());
            existingLoan.setAmount(updatedLoan.getAmount());
            existingLoan.setStatus(updatedLoan.getStatus());
            return loanRepository.save(existingLoan);
        } else {
            throw new RuntimeException("Loan not found with ID: " + id);
        }
    }


    // Delete a loan
    @DeleteMapping("/{id}")
    public String deleteLoan(@PathVariable Long id) {
        loanRepository.deleteById(id);
        return "Loan with ID " + id + " deleted successfully!";
    }
}
