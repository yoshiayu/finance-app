package com.example.portfolio.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "accounts")
public class Account {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 口座名（例：SBI 証券 NISA口座）
    @Column(nullable = false, length = 100)
    private String name;

    // 証券会社（例：SBI, 楽天, マネックス）
    @Column(nullable = false, length = 50)
    private String broker;

    // 口座種別（特定, 一般, NISA, iDeCo など）
    @Column(nullable = false, length = 50)
    private String accountType;

    public Account() {
    }

    public Account(String name, String broker, String accountType) {
        this.name = name;
        this.broker = broker;
        this.accountType = accountType;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getBroker() {
        return broker;
    }

    public String getAccountType() {
        return accountType;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setBroker(String broker) {
        this.broker = broker;
    }

    public void setAccountType(String accountType) {
        this.accountType = accountType;
    }
}

