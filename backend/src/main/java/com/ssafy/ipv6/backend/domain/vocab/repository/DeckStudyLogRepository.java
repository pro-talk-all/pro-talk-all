package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.entity.DeckStudyLogEntity;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DeckStudyLogRepository extends JpaRepository<DeckStudyLogEntity, Long> {
  List<DeckStudyLogEntity> findByUser_UserIdOrderByStudyAtDesc(UUID userId);
}
