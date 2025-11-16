package com.example.portfolio.controller;

import com.example.portfolio.entity.Account;
import com.example.portfolio.entity.Trade;
import com.example.portfolio.repository.AccountRepository;
import com.example.portfolio.repository.TradeRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/trades")
public class TradeController {

    private final TradeRepository tradeRepository;
    private final AccountRepository accountRepository;

    public TradeController(TradeRepository tradeRepository,
                           AccountRepository accountRepository) {
        this.tradeRepository = tradeRepository;
        this.accountRepository = accountRepository;
    }

    @GetMapping
    public List<Trade> list() {
        return tradeRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<Trade> create(
            @RequestParam Long accountId,
            @RequestParam String tradeDate,
            @RequestParam String symbol,
            @RequestParam String side,
            @RequestParam BigDecimal quantity,
            @RequestParam BigDecimal price
    ) {
        Account account = accountRepository.findById(accountId)
                .orElse(null);
        if (account == null) {
            return ResponseEntity.badRequest().build();
        }

        LocalDate date = LocalDate.parse(tradeDate);

        Trade trade = new Trade(
                account,
                date,
                symbol,
                side,
                quantity,
                price
        );
        return ResponseEntity.ok(tradeRepository.save(trade));
    }
}

