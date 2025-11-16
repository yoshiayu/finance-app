package com.example.portfolio.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "positions")
public class Position {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // どの口座のポジションか
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "account_id", nullable = false)
    private Account account;

    // ティッカー（例：7203.T, 1306.T など）
    @Column(nullable = false, length = 50)
    private String symbol;

    // 銘柄名
    @Column(nullable = false, length = 200)
    private String name;

    // 資産クラス（株式, ETF, 投信, 債券など）
    @Column(nullable = false, length = 50)
    private String assetClass;

    // 保有数量
    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal quantity;

    // 取得単価
    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal avgPrice;

    // 現在値（ダミー or 手入力）
    @Column(nullable = false, precision = 19, scale = 4)
    private BigDecimal marketPrice;

    public Position() {
    }

    public Position(
            Account account,
            String symbol,
            String name,
            String assetClass,
            BigDecimal quantity,
            BigDecimal avgPrice,
            BigDecimal marketPrice
    ) {
        this.account = account;
        this.symbol = symbol;
        this.name = name;
        this.assetClass = assetClass;
        this.quantity = quantity;
        this.avgPrice = avgPrice;
        this.marketPrice = marketPrice;
    }

    public Long getId() {
        return id;
    }

    public Account getAccount() {
        return account;
    }

    public String getSymbol() {
        return symbol;
    }

    public String getName() {
        return name;
    }

    public String getAssetClass() {
        return assetClass;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public BigDecimal getAvgPrice() {
        return avgPrice;
    }

    public BigDecimal getMarketPrice() {
        return marketPrice;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setAccount(Account account) {
        this.account = account;
    }

    public void setSymbol(String symbol) {
        this.symbol = symbol;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setAssetClass(String assetClass) {
        this.assetClass = assetClass;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public void setAvgPrice(BigDecimal avgPrice) {
        this.avgPrice = avgPrice;
    }

    public void setMarketPrice(BigDecimal marketPrice) {
        this.marketPrice = marketPrice;
    }
}

