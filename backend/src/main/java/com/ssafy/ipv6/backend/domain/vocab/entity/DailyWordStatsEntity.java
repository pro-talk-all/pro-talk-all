package com.ssafy.ipv6.backend.domain.vocab.entity;

import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * 일자별 사용자 단어 학습 통계
 */
@Entity
@Table(name = "daily_user_word_stats")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class DailyWordStatsEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long dailyStatId;

    private LocalDate dailyStatDate; //통계일자

    private Integer totalStudyTime; //총 공부 시간

    private Integer totalCorrectCount = 0; //총 정답 개수

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private UserEntity user;
}
