package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.entity.TestUserAnswerEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VocabTestUserAnswerRepository extends JpaRepository<TestUserAnswerEntity, Long> {
    void deleteByTestAttempt_TestAttemptIdIn(Iterable<java.util.UUID> testAttemptIds);
}
