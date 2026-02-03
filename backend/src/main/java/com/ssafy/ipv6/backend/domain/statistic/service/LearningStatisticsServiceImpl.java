package com.ssafy.ipv6.backend.domain.statistic.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationScoresResponseDto;
import com.ssafy.ipv6.backend.domain.statistic.dto.response.LearningStatisticsResponseDto;
import com.ssafy.ipv6.backend.domain.statistic.entity.LearningStatisticsEntity;
import com.ssafy.ipv6.backend.domain.statistic.repository.LearningStatisticsRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class LearningStatisticsServiceImpl implements LearningStatisticsService{

    private final LearningStatisticsRepository learningStatisticsRepository;
    private final AuthService authService;

    @Override
    public LearningStatisticsResponseDto getLearningStatistics(LoginUserDto loginUser, UUID userId) {

        authService.validateSelfOrAdmin(loginUser, userId);

        LearningStatisticsEntity statistics = learningStatisticsRepository.findByUserId(userId)
            .orElseThrow(() -> new CustomException(ErrorCode.STATISTICS_NOT_FOUND));

        return LearningStatisticsResponseDto.from(statistics);
    }

    /*
     * 시뮬레이션 완료 후 AI가 응답한 5대점수를 받아오는 메서드
     * - 5대 점수 각각의 평균점수를 통계 테이블에 저장함
     */
    @Override
    public void applySimulationResult(UUID userId, SimulationScoresResponseDto response) {

        LearningStatisticsEntity statistics = learningStatisticsRepository.findByUserId(userId)
            .orElseGet(() -> {
                LearningStatisticsEntity newStatistics = LearningStatisticsEntity.builder()
                    .scoreComprehension(0)
                    .scoreClarity(0)
                    .scoreEtiquette(0)
                    .scoreExpression(0)
                    .scoreAccuracy(0)
                    .totalSimulCount(0)
                    .totalVocabCount(0)
                    .userId(userId)
                    .build();

                return learningStatisticsRepository.save(newStatistics);
            });

        statistics.updateScores(
            response.getScoreComprehension(),
            response.getScoreAccuracy(),
            response.getScoreEtiquette(),
            response.getScoreExpression(),
            response.getScoreClarity()
        );
        statistics.incrementSimulCount();
    }

    /*
     * 단어장 테스트 통과 시 학습한 단어장의 개수를 한개 늘리는 메서드
     * - 해당 유저가 이미 vocabId의 단어장을 이미 통과한 적이 있는지 확인
     * -
     */
    @Override
    public void applyDeckResult(UUID userId, Long vocabId) {

        LearningStatisticsEntity statistics = learningStatisticsRepository.findByUserId(userId)
            .orElseGet(() -> learningStatisticsRepository.save(
                LearningStatisticsEntity.builder()
                    .userId(userId)
                    .scoreComprehension(0)
                    .scoreClarity(0)
                    .scoreEtiquette(0)
                    .scoreExpression(0)
                    .scoreAccuracy(0)
                    .totalSimulCount(0)
                    .totalVocabCount(0)
                    .build()
            ));

        statistics.incrementVocabCount();


    }


}
