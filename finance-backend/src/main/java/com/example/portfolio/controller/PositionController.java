package com.example.portfolio.controller;

import com.example.portfolio.entity.Account;
import com.example.portfolio.entity.Position;
import com.example.portfolio.repository.AccountRepository;
import com.example.portfolio.repository.PositionRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/positions")
public class PositionController {

    private final PositionRepository positionRepository;
    private final AccountRepository accountRepository;

    public PositionController(PositionRepository positionRepository,
                              AccountRepository accountRepository) {
        this.positionRepository = positionRepository;
        this.accountRepository = accountRepository;
    }

    @GetMapping
    public List<Position> list() {
        return positionRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<Position> create(
            @RequestParam Long accountId,
            @RequestParam String symbol,
            @RequestParam String name,
            @RequestParam String assetClass,
            @RequestParam BigDecimal quantity,
            @RequestParam BigDecimal avgPrice,
            @RequestParam BigDecimal marketPrice
    ) {
        Account account = accountRepository.findById(accountId)
                .orElse(null);
        if (account == null) {
            return ResponseEntity.badRequest().build();
        }

        Position position = new Position(
                account,
                symbol,
                name,
                assetClass,
                quantity,
                avgPrice,
                marketPrice
        );
        return ResponseEntity.ok(positionRepository.save(position));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!positionRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        positionRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}

