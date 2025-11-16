package com.example.portfolio.repository;

import com.example.portfolio.entity.Trade;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TradeRepository extends JpaRepository<Trade, Long> {
    @Override
    @EntityGraph(attributePaths = {"account"})
    List<Trade> findAll();
}

