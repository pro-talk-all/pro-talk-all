package com.ssafy.ipv6.backend.domain.simulation.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.ipv6.backend.domain.ai.dto.response.FeedbackResponseDto;
import com.ssafy.ipv6.backend.domain.ai.service.AiService;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.SimulationRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.*;
import com.ssafy.ipv6.backend.domain.simulation.entity.EvaluationScoreEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioRequirementEntity;
import com.ssafy.ipv6.backend.domain.simulation.repository.EvaluationScoreRespository;
import com.ssafy.ipv6.backend.domain.simulation.repository.SimulationRepository;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import com.ssafy.ipv6.backend.domain.simulation.repository.ScenarioRepository;
import com.ssafy.ipv6.backend.domain.simulation.repository.SimulationScoreRepository;
import com.ssafy.ipv6.backend.domain.ojt.progress.service.UserOjtProgressService;
import com.ssafy.ipv6.backend.domain.statistic.service.LearningStatisticsService;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SimulationServiceImpl implements SimulationService {

    private final ScenarioRepository scenarioRepository;
    private final SimulationRepository simulationRepository;
    private final UserRepository userRepository;
    private final SimulationScoreRepository simulationScoreRepository;
    private final EvaluationScoreRespository evaluationScoreRespository;
    private final AiService aiService;
    private final LearningStatisticsService learningStatisticsService;
    private final UserOjtProgressService userOjtProgressService; // NEW INJECTION
    private final ObjectMapper objectMapper;

    // 조건에 맞는 시나리오 조회
    @Override
    @Transactional(readOnly = true)
    public List<ScenarioResponseDto> getScenarios(UUID userId, ScenarioRequestDto dto) {
        // 유저 검증 및 엔티티 조회
        UserEntity user = validateAndGetUser(userId);

        // 시나리오 난이도 추가

        // 해당 유저의 최고 점수를 포함한 시나리오 정보 조회
        List<ScenarioRepository.ScenarioProjection> result = scenarioRepository.searchScenarios(userId, dto);

        // 조회된 시나리오가 없는 경우 (JPA 는 null 반환 X)
        if (result.isEmpty()) {
            throw new CustomException(ErrorCode.SCENARIO_NOT_FOUND); // 404
        }

        // DTO 로 변환하여 반환
        return result.stream()
                .map(ScenarioResponseDto::fromEntity)
                .collect(Collectors.toList());
    }

    // 특정 시나리오 상세 조회 -> 시뮬레이션 시도 화면에 함께 제공
    @Override
    public ScenarioDetailResponseDto getScenarioDetail(UUID scenarioId, UUID userId) {
        // JWT 에서 가져온 userId가 정상적으로 넘어왔는지 확인
        if (userId == null) {
            throw new CustomException(ErrorCode.UNAUTHORIZED_USER); // 401
        }
        // userId 유효성 검사
        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND)); // 404

        // scenarioId 유효성 검사
        ScenarioEntity scenario = scenarioRepository.findById(scenarioId)
                .orElseThrow(() -> new CustomException(ErrorCode.SCENARIO_NOT_FOUND));

        // dto 에 시나리오 정보와 요구사항을 담아 반환
        return ScenarioDetailResponseDto.fromEntity(scenario);
    }

    // 입력값을 받아 AI 총평을 포함하여 DB에 등록
    @Transactional
    public SimulationResponseDto submitSimulationAttemptWithAi(SimulationRequestDto dto, UserEntity user) {
        // 존재하는 시나리오인지 확인, 404
        ScenarioEntity scenario = scenarioRepository.findById(dto.getScenarioId())
                .orElseThrow(() -> new CustomException(ErrorCode.SCENARIO_NOT_FOUND));

        // entity 생성 (score, totalContent 값 없음) 및 AI 호출
        SimulationAttemptEntity attempt = SimulationAttemptEntity.of(dto, user, scenario);

        // 컬처핏 결정 로직 (Service Layer에서 처리)
        String cultureFit = (user.getCompany() != null && user.getCompany().getCultureFit() != null && !user.getCompany().getCultureFit().isBlank())
                ? user.getCompany().getCultureFit()
                : "부서 간의 협력과 긍정적인 파트너십을 강조하는 문구를 포함하세요.";

        FeedbackResponseDto aiResponse = aiService.getFeedback(attempt, cultureFit);

        // 결과를 DB에 반영
        processSimulationResults(user.getUserId(), attempt, aiResponse);

        // 응답 DTO 로 변환하여 반환
        return SimulationResponseDto.fromEntity(attempt, aiResponse.getReplyContent(), aiResponse.getImprovementList());
    }

    // 데이터 채워서 DB에 저장 (시뮬레이션 기록, 통계)
    private void processSimulationResults(UUID userId, SimulationAttemptEntity attempt,
            FeedbackResponseDto aiResponse) {
        try {
            // DTO -> JSON 변환
            String fullAiResponseJson = objectMapper.writeValueAsString(aiResponse);
            attempt.updateAiFeedback(aiResponse.getTotalScore(), fullAiResponseJson);
        } catch (JsonProcessingException e) {
            throw new CustomException(ErrorCode.INTERNAL_SERVER_ERROR);
        }

        // 시뮬레이션 기록 저장
        SimulationAttemptEntity simulationAttemptEntity =  simulationRepository.save(attempt);

        System.out.println("totalComment: " + aiResponse.getTotalComment());
        System.out.println("accuracy: " + aiResponse.getEvaluation().getScoreAccuracy());
        System.out.println("clarity: " + aiResponse.getEvaluation().getScoreClarity());
        System.out.println("comprehension: " + aiResponse.getEvaluation().getScoreComprehension());
        System.out.println("expression: " + aiResponse.getEvaluation().getScoreExpression());
        System.out.println("etiquette: " + aiResponse.getEvaluation().getScoreEtiquette());

        // 통계 정보 업데이트
        learningStatisticsService.applySimulationResult(userId,
                SimulationScoresResponseDto.from(aiResponse.getEvaluation()));

        // OJT 진행 상태 업데이트
        userOjtProgressService.updateProgressAfterSimulation(userId, aiResponse.getTotalScore());

        evaluationScoreRespository.save(EvaluationScoreEntity.from(simulationAttemptEntity, aiResponse.getEvaluation()));
    }

    // 특정 회원의 시뮬레이션 기록 리스트를 반환
    // 관리자의 경우 모든 회원의 리스트 조회 가능
    @Transactional
    @Override
    public List<SimulationResultResponseDto> getSimulationHistoryByUserId(UUID targetUserId, UUID currentUserId) {
        // UUID 가 잘 넘어왔는지, 존재하는 회원인지 확인
        UserEntity currentUser = validateAndGetUser(currentUserId);

        // 서비스/기업 관리자가 아니면서, 요청받은 targetUserId가 본인의 ID가 아닐 경우
        checkPermission(currentUser, targetUserId);

        // 타겟 유저가 실제로 존재하는지만 체크
        if (!userRepository.existsById(targetUserId)) {
            throw new CustomException(ErrorCode.USER_NOT_FOUND); // 404
        }

        // 유저의 시뮬레이션 결과 목록 조회
        List<SimulationAttemptEntity> entityList = simulationRepository
                .findByUser_UserIdOrderByCreatedAtDesc(targetUserId);

        // DTO 로 변환 후 반환
        return entityList.stream()
                .map(SimulationResultResponseDto::from)
                .collect(Collectors.toList());
    }

    // 시뮬레이션 결과 상세 조회 -> Statistic 도메인에 같은 기능 있음
    @Override
    @Transactional(readOnly = true) // 데이터를 건드리지 않음
    public SimulationResultDetailResponseDto getSimulationDetail(UUID simulAttemptId, UUID userId) {
        // 시뮬레이션 결과 상세 조회 (없으면 404)
        SimulationAttemptEntity entity = simulationRepository.findById(simulAttemptId)
                .orElseThrow(() -> new CustomException(ErrorCode.HISTORY_NOT_FOUND));

        // UUID 가 잘 넘어왔는지, 존재하는 회원인지 확인
        UserEntity currentUser = validateAndGetUser(userId);

        // 서비스/기업 관리자가 아니면서, 요청받은 userId가 본인의 ID가 아닐 경우
        UserEntity target = entity.getUser();
        checkPermission(currentUser, target.getUserId());

        List<String> feedbackReasons = List.of();
        EvaluationScoreDto evaluationScore = null;
        try {
            if (entity.getAiTotalContent() != null && !entity.getAiTotalContent().isBlank()) {
                FeedbackResponseDto aiResponse = objectMapper.readValue(entity.getAiTotalContent(), FeedbackResponseDto.class);
                feedbackReasons = aiResponse.getImprovementList();

                FeedbackResponseDto.EvaluationDetails details = aiResponse.getEvaluation();
                if (details != null) {
                    evaluationScore = EvaluationScoreDto.builder()
                        .scoreComprehension(details.getScoreComprehension())
                        .scoreAccuracy(details.getScoreAccuracy())
                        .scoreEtiquette(details.getScoreEtiquette())
                        .scoreExpression(details.getScoreExpression())
                        .scoreClarity(details.getScoreClarity())
                        .build();
                }
            }
        } catch (JsonProcessingException e) {
            // JSON 파싱 실패 시 빈 리스트 혹은 기본 메시지 처리 (500 에러 방지)
            System.err.println("Failed to parse AI feedback JSON: " + e.getMessage());
        }

        // Entity -> DTO 변환
        return SimulationResultDetailResponseDto.from(entity, feedbackReasons, evaluationScore);
    }

    // 시뮬레이션 평가 점수 조회
    @Transactional(readOnly = true)
    @Override
    public SimulationScoreResponseDto getSimulationScores(UUID targetUserId, UUID currentUserId) {
        // UUID 가 잘 넘어왔는지, 존재하는 회원인지 확인
        UserEntity currentUser = validateAndGetUser(currentUserId);

        // 서비스/기업 관리자가 아니면서, 요청받은 userId가 본인의 ID가 아닌지 확인
        checkPermission(currentUser, targetUserId);

        // 평가 점수 리스트 가져오기
        List<EvaluationScoreEntity> entities = simulationScoreRepository
                .findAllBySimulationAttempt_User_UserId(targetUserId);
        // 리스트 크기로 시도 개수 카운트
        int completeSimulCount = entities.size();

        // DTO 로 반환
        return SimulationScoreResponseDto.fromEntity(entities, completeSimulCount);
    }

    /**
     * 공통 검증 로직 모듈화
     */

    // UUID 가 잘 넘어왔는지, 존재하는 유저인지 확인 후 userEntity 반환
    private UserEntity validateAndGetUser(UUID userId) {
        // JWT 에서 가져온 userId가 정상적으로 넘어왔는지
        if (userId == null) {
            throw new CustomException(ErrorCode.UNAUTHORIZED_USER); // 401
        }
        // 존재하는 유저인지 확인
        return userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND)); // 404
    }

    // 서비스/기업 관리자가 아니면서, 요청받은 userId가 본인의 ID가 아닌지 확인
    // 리스트 조회, 상세 조회, 평가 점수 조회 시 사용
    private void checkPermission(UserEntity currentUser, UUID targetUserId) {
        if (currentUser.getRole() == UserRole.USER && !currentUser.getUserId().equals(targetUserId)) {
            throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
        }
    }
}
