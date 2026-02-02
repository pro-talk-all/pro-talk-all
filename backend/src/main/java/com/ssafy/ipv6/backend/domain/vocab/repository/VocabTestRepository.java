package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.entity.TestQuestionEntity;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VocabTestRepository extends JpaRepository<TestQuestionEntity, Long> {
    @EntityGraph(attributePaths = {"choices"})
    List<TestQuestionEntity> findByWord_WordIdIn(List<Long> wordIds);
}
