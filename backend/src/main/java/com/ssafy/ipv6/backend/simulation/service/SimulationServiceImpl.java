package com.ssafy.ipv6.backend.simulation.service;

import com.ssafy.ipv6.backend.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.dto.ErrorCode;
import com.ssafy.ipv6.backend.exception.CustomException;
import com.ssafy.ipv6.backend.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.simulation.dto.request.SimulationRequestDto;
import com.ssafy.ipv6.backend.simulation.dto.response.ScenarioResponseDto;
import com.ssafy.ipv6.backend.simulation.dto.response.SimulationResponseDto;
import com.ssafy.ipv6.backend.simulation.entity.ScenarioEntity;
import com.ssafy.ipv6.backend.simulation.entity.SimulationAttemptEntity;
import com.ssafy.ipv6.backend.simulation.repository.ScenarioRepository;
import com.ssafy.ipv6.backend.simulation.repository.SimulationRepository;
import com.ssafy.ipv6.backend.user.entity.UserEntity;
import com.ssafy.ipv6.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.apache.catalina.User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SimulationServiceImpl implements SimulationService {

    private final ScenarioRepository scenarioRepository;
    private final SimulationRepository simulationRepository;
    private final UserRepository userRepository;

    // 조건에 맞는 시나리오 조회
    @Override
    @Transactional(readOnly = true)
    public List<ScenarioResponseDto> getScenarios(UUID userId, ScenarioRequestDto dto) {
        // JWT 에서 가져온 userId가 정상적으로 넘어왔는지 확인
        if (userId == null) {
            throw new CustomException(ErrorCode.UNAUTHORIZED_USER); // 401
        }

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

    // 입력값을 받아 AI 총평을 포함하여 DB에 등록
    @Transactional
    public SimulationResponseDto submitSimulationAttemptWithAi(SimulationRequestDto dto, UUID userId){
        // JWT 에서 가져온 userId가 정상적으로 넘어왔는지
        if (userId == null) {
            throw new CustomException(ErrorCode.UNAUTHORIZED_USER);
        }

        // 존재하는 유저인지 확인
        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new CustomException(ErrorCode.UNAUTHORIZED_USER));

        // 존재하는 시나리오인지 확인, 404
        ScenarioEntity scenario = scenarioRepository.findById(dto.getScenarioId())
                .orElseThrow(()-> new CustomException(ErrorCode.SCENARIO_NOT_FOUND));

        // 기업 회원은 필수조건이 아니므로 가져오기만 함
        CompanyEntity company = user.getCompany();

        // AI 호출
        // TODO : AI 통신 및 파싱 로직 구현
        // AiFeedbackResponse aiTotalContent = aiService.analyzeContent(dto.getInputContent());
        //int score = aiFeedback.getScore();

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
                    .studiedAt(learningTime)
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
}
