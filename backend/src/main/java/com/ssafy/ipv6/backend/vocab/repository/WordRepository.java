package com.ssafy.ipv6.backend.vocab.repository;

import com.ssafy.ipv6.backend.vocab.entity.WordEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WordRepository extends JpaRepository<WordEntity, Long> {
    List<WordEntity> findByWordTermContaining(String wordTerm);
}
