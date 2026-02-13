package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.entity.DailyWordStatsEntity;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DailyWordStatsRepository extends JpaRepository<DailyWordStatsEntity, Long> {
  List<DailyWordStatsEntity> findByUser_UserIdOrderByDailyStatDateDesc(UUID userId);

  Optional<DailyWordStatsEntity> findByUser_UserIdAndDailyStatDate(
      UUID userId, LocalDate dailyStatDate);
}
