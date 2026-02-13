package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.entity.TestQuestionEntity;
import java.util.List;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VocabTestRepository extends JpaRepository<TestQuestionEntity, Long> {
  @EntityGraph(attributePaths = {"choices"})
  List<TestQuestionEntity> findByWord_WordIdIn(List<Long> wordIds);
}
