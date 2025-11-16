package com.example.portfolio.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "trades")
public class Trade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // どの口座の約定か
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "account_id", nullable = false)
    private Account account;

    // 約定日
    @Column(nullable = false)
    private LocalDate tradeDate;

    // ティッカー
    @Column(nullable = false, length = 50)
    private String symbol;

    // 売買区分（BUY / SELL）
    @Column(nullable = false, length = 10)
    private String side;

    // 約定数量
    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal quantity;

    // 約定単価
    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal price;

    public Trade() {
    }

    public Trade(
            Account account,
            LocalDate tradeDate,
            String symbol,
            String side,
            BigDecimal quantity,
            BigDecimal price
    ) {
        this.account = account;
        this.tradeDate = tradeDate;
        this.symbol = symbol;
        this.side = side;
        this.quantity = quantity;
        this.price = price;
    }

    public Long getId() {
        return id;
    }

    public Account getAccount() {
        return account;
    }

    public LocalDate getTradeDate() {
        return tradeDate;
    }

    public String getSymbol() {
        return symbol;
    }

    public String getSide() {
        return side;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setAccount(Account account) {
        this.account = account;
    }

    public void setTradeDate(LocalDate tradeDate) {
        this.tradeDate = tradeDate;
    }

    public void setSymbol(String symbol) {
        this.symbol = symbol;
    }

    public void setSide(String side) {
        this.side = side;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }
}

