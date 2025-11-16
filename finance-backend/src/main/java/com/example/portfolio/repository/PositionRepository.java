package com.example.portfolio.repository;

import com.example.portfolio.entity.Position;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PositionRepository extends JpaRepository<Position, Long> {
    @Override
    @EntityGraph(attributePaths = {"account"})
    List<Position> findAll();
}

