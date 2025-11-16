package com.example.portfolio.controller;

import com.example.portfolio.entity.Position;
import com.example.portfolio.repository.PositionRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final PositionRepository positionRepository;

    public DashboardController(PositionRepository positionRepository) {
        this.positionRepository = positionRepository;
    }

    @GetMapping
    public Map<String, Object> getSummary() {
        List<Position> positions = positionRepository.findAll();

        BigDecimal totalValue = BigDecimal.ZERO;
        BigDecimal totalCost = BigDecimal.ZERO;
        Map<String, BigDecimal> byAssetClass = new HashMap<>();

        for (Position p : positions) {
            BigDecimal value = p.getMarketPrice().multiply(p.getQuantity());
            BigDecimal cost = p.getAvgPrice().multiply(p.getQuantity());
            totalValue = totalValue.add(value);
            totalCost = totalCost.add(cost);

            byAssetClass.merge(
                    p.getAssetClass(),
                    value,
                    BigDecimal::add
            );
        }

        BigDecimal pl = totalValue.subtract(totalCost);

        Map<String, Object> result = new HashMap<>();
        result.put("totalValue", totalValue);
        result.put("totalCost", totalCost);
        result.put("pl", pl);
        result.put("byAssetClass", byAssetClass);

        return result;
    }
}

