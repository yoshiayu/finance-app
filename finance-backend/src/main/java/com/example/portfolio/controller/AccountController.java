package com.example.portfolio.controller;

import com.example.portfolio.entity.Account;
import com.example.portfolio.repository.AccountRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    private final AccountRepository accountRepository;

    public AccountController(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    @GetMapping
    public List<Account> list() {
        return accountRepository.findAll();
    }

    @PostMapping
    public Account create(@Valid @RequestBody Account account) {
        return accountRepository.save(account);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Account> get(@PathVariable Long id) {
        return accountRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Account> update(
            @PathVariable Long id,
            @Valid @RequestBody Account updated
    ) {
        return accountRepository.findById(id)
                .map(existing -> {
                    existing.setName(updated.getName());
                    existing.setBroker(updated.getBroker());
                    existing.setAccountType(updated.getAccountType());
                    return ResponseEntity.ok(accountRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!accountRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        accountRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}

