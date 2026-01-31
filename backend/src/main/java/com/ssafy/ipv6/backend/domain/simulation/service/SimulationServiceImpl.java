package com.ssafy.ipv6.backend.domain.simulation.service;

import com.ssafy.ipv6.backend.domain.ai.service.AiService;
import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.SimulationRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.*;
import com.ssafy.ipv6.backend.domain.simulation.entity.EvaluationScoreEntity;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.*;
import com.ssafy.ipv6.backend.domain.simulation.repository.SimulationRepository;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import com.ssafy.ipv6.backend.domain.simulation.repository.ScenarioRepository;
import com.ssafy.ipv6.backend.domain.simulation.repository.SimulationScoreRepository;
import com.ssafy.ipv6.backend.domain.statistic.entity.LearningStatisticsEntity;
import com.ssafy.ipv6.backend.domain.statistic.repository.LearningStatisticsRepository;
import com.ssafy.ipv6.backend.domain.statistic.service.LearningStatisticsService;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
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
    private final AiService aiService;
    private final LearningStatisticsService learningStatisticsService;

    // 조건에 맞는 시나리오 조회
    @Override
    @Transactional(readOnly = true)
    public List<ScenarioResponseDto> getScenarios(UUID userId, ScenarioRequestDto dto) {
        // 유저 검증 및 엔티티 조회
        UserEntity user = validateAndGetUser(userId);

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
        userRepository.findById(userId)
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND)); // 404

        // scenarioId 유효성 검사
        ScenarioEntity scenario = scenarioRepository.findById(scenarioId)
            .orElseThrow(()-> new CustomException(ErrorCode.SCENARIO_NOT_FOUND));

        // AI 호출로 시나리오 필수 요건 생성
        // TODO : AI 를 이용한 요구사항 생성
        //String aiResponse = aiService.getRequirementsWithAi();

        // 더미 데이터 (임시)
        String aiResponse = "받는 사람: 김싸피 부장\n" +
            "참조: 박싸피 부장\n" +
            "첨부파일: 프로젝트 제안서";

        // \n 를 기준으로 String -> List
        List<String> requirements = Arrays.stream(aiResponse.split("\n"))
            .filter(s -> !s.isBlank())
            .collect(Collectors.toList());

        // dto 에 시나리오 정보와 요구사항을 담아 반환
        return ScenarioDetailResponseDto.builder()
            .scenarioId(scenarioId)
            .title(scenario.getTitle())
            .description(scenario.getDescription())
            .requirements(requirements)
            .build();
    }

    // 입력값을 받아 AI 총평을 포함하여 DB에 등록
    @Transactional
    public SimulationResponseDto submitSimulationAttemptWithAi(SimulationRequestDto dto, UUID userId){
        // 유저 검증 및 엔티티 조회
        UserEntity user = validateAndGetUser(userId);

        // 존재하는 시나리오인지 확인, 404
        ScenarioEntity scenario = scenarioRepository.findById(dto.getScenarioId())
                .orElseThrow(()-> new CustomException(ErrorCode.SCENARIO_NOT_FOUND));

        // 기업 회원은 필수조건이 아니므로 가져오기만 함
        CompanyEntity company = user.getCompany();

        // AI 호출
        // TODO : AI 통신 및 파싱 로직 구현
        // AiFeedbackResponse aiTotalContent = aiService.analyzeContent(dto.getInputContent());
        //int score = aiFeedback.getScore();

        // TODO : AI 총평 속 점수 EvaluationScoreEntity 에 담아 해당 DB에 저장
        // TODO : AI 총평 속 점수 각각의 평균 점수 LearningStatisticsEntity에 담아 해당 DB에 저장(규봉: 이미 해놔서 주석만 해제하고 변수만 넣어주면 됨)
//        learningStatisticsService.applySimulationResult(userId,
//            SimulationScoresResponseDto.builder()
//                .scoreComprehension(comprehension)
//                .scoreAccuracy(accuracy)
//                .scoreEtiquette(etiquette)
//                .scoreExpression(expression)
//                .scoreClarity(clarity)
//                .build());

        // 구현 전이라 임시로
        String aiTotalContent = "{\"message\": \"임시 AI 총평입니다.\"}";
        int score = 60;
        int learningTime = 600;

        // TODO : 학습시간, 아직 어떻게 할지 미정

        // cc 를 List -> String 으로 변환하여 저장
        String ccString = dto.getUserCc() != null ? String.join(", ", dto.getUserCc()) : null;
        String bccString = dto.getUserBcc() != null ? String.join(", ", dto.getUserBcc()) : null;

        // aiQuestion 은 dto 에 포함되어 있는 걸로 가정
        // entity 생성
        SimulationAttemptEntity attempt = SimulationAttemptEntity.builder()
                    .simulQuestion(dto.getSimulQuestion())
                    .userSubject(dto.getUserSubject())
                    .userCc(ccString)
                    .userBcc(bccString)
                    .recipientRole(dto.getRecipientRole())
                    .attachmentTitle(dto.getAttachmentTitle())
                    .inputContent(dto.getInputContent())
                    .studyDuration(learningTime)
                    .aiTotalContent(aiTotalContent)
                    .score(score)
                    .user(user)
                    .scenario(scenario)
                    .company(company)
                    .build();

        // DB 저장
        SimulationAttemptEntity entity = simulationRepository.save(attempt);
        return SimulationResponseDto.fromEntity(entity);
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
        List<SimulationAttemptEntity> entityList = simulationRepository.findByUser_UserIdOrderByStudiedAtDesc(targetUserId);

        // DTO 로 변환 후 반환
        return entityList.stream()
            .map(entity-> SimulationResultResponseDto.builder()
                .simulAttemptId(entity.getSimulAttemptId())
                .title(entity.getScenario().getTitle())
                .score(entity.getScore())
                .studiedAt(entity.getStudiedAt())
                .build())
            .collect(Collectors.toList());
    }

    // 시뮬레이션 결과 상세 조회
    @Override
    @Transactional(readOnly = true) // 데이터를 건드리지 않음
    public SimulationResultDetailResponseDto getSimulationDetail(UUID simulAttemptId, UUID userId) {
        // 시뮬레이션 결과 상세 조회 (없으면 404)
        SimulationAttemptEntity entity = simulationRepository.findById(simulAttemptId)
            .orElseThrow(() -> new CustomException(ErrorCode.HISTORY_NOT_FOUND));

        // UUID 가 잘 넘어왔는지, 존재하는 회원인지 확인
        UserEntity currentUser = validateAndGetUser(userId);

        // 서비스/기업 관리자가 아니면서, 요청받은 userId가 본인의 ID가 아닐 경우
        UUID ownerId = entity.getUser().getUserId();
        checkPermission(currentUser, ownerId);

        // AI 기능 구현 전이므로 더미데이터, 기능 추가 후 삭제 예정
        List<String> feedbackReasons = List.of(
            "제목에 말머리/프로젝트 명을 넣으면 가독성이 높아집니다.",
            "내용이 너무 장황합니다. 간결하게 두괄식으로 표현할수록 상사가 이해하기 좋습니다.",
            "마무리 인사 등이 빠져있습니다."
        );
        // AI 로직
        // String comment = entity.getAiTotalContent();
        // List<String> feedbackReasons = Arrays.stream(comment.split("\n"))
        //  .filter(s -> !s.isBlank())
        //  .toList();

        // Entity -> DTO 변환
        return SimulationResultDetailResponseDto.from(entity, feedbackReasons);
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
        List<EvaluationScoreEntity> entities = simulationScoreRepository.findAllBySimulationAttempt_User_UserId(targetUserId);
        // 리스트 크기로 시도 개수 카운트
        int completeSimulCount = entities.size();

        // DTO 로 반환
        return SimulationScoreResponseDto.fromEntity(entities, completeSimulCount);
    }

    /**
     *   공통 검증 로직 모듈화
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
