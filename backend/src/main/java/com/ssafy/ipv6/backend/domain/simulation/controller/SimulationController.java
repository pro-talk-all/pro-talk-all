package com.ssafy.ipv6.backend.domain.simulation.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.SimulationRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.ScenarioDetailResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.ScenarioResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResultDetailResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResultResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationScoreResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.service.SimulationService;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@Tag(name = "Simulation", description = "시뮬레이션 API")
@RequiredArgsConstructor
@RequestMapping("/simulations")
public class SimulationController {

  private final SimulationService simulationService;

  /**
   * 조건별 시나리오 목록 조회
   *
   * @param dto 검색 필터(카테고리, 채널, 난이도 등)
   * @param userId 로그인한 사용자 ID
   * @return 시나리오 목록 응답
   */
  @Operation(summary = "시나리오 조회", description = "이용 가능한 시나리오를 조회합니다.")
  @GetMapping("/scenarios")
  public ResponseEntity<ResponseDto<List<ScenarioResponseDto>>> getScenarios(
      @Valid @ModelAttribute ScenarioRequestDto dto, @LoginUser UUID userId) {
    List<ScenarioResponseDto> scenarios = simulationService.getScenarios(userId, dto);
    return ResponseDto.success(HttpStatus.OK, "시나리오를 성공적으로 조회했습니다.", scenarios);
  }

  /**
   * 시나리오 상세 조회
   *
   * @param scenarioId 조회할 시나리오 ID
   * @param userId 로그인한 사용자 ID
   * @return 시나리오 상세 정보 응답
   */
  @Operation(summary = "시나리오 상세 조회", description = "시나리오 상세 정보를 조회합니다.")
  @GetMapping("/scenarios/{scenarioId}")
  public ResponseEntity<ResponseDto<ScenarioDetailResponseDto>> getScenarioDetail(
      @PathVariable("scenarioId") UUID scenarioId, @LoginUser UUID userId) {
    ScenarioDetailResponseDto scenarioDetail =
        simulationService.getScenarioDetail(scenarioId, userId);
    return ResponseDto.success(HttpStatus.OK, "시나리오 상세 정보를 성공적으로 조회했습니다.", scenarioDetail);
  }

  /**
   * 시뮬레이션 수행 후 결과 저장
   *
   * @param dto 시뮬레이션 시도 내용
   * @param userId 로그인한 사용자 ID
   * @return 시뮬레이션 결과 (답장) 응답
   */
  @Operation(summary = "시뮬레이션 수행 후 저장", description = "시뮬레이션을 수행 후 결과를 저장합니다.")
  @PostMapping("/attempts")
  public ResponseEntity<ResponseDto<SimulationResponseDto>> submitSimulationAttempt(
      @Valid @RequestBody SimulationRequestDto dto,
      @Parameter(hidden = true) @LoginUser UserEntity user) { // @Parameter 는 swagger 테스트용
    // 시뮬레이션 수행 결과 등록 후 응답
    SimulationResponseDto result = simulationService.submitSimulationAttemptWithAi(dto, user);
    return ResponseDto.success(HttpStatus.CREATED, "시뮬레이션을 성공적으로 완료했습니다.", result);
  }

  /**
   * 특정 회원의 시뮬레이션 수행 결과를 리스트로 조회 (관리자는 모든 유저의 기록 조회 가능)
   *
   * @param userId userId 를 가진 회원의 시뮬레이션 기록을 조회
   * @param loginUserId 현재 로그인된 사용자 ID
   * @return 해당 유저의 시뮬레이션 기록 목록 응답
   */
  @Operation(summary = "사용자 시뮬레이션 결과 조회", description = "특정 회원의 시뮬레이션 결과를 조회합니다.")
  @GetMapping("/attempts/result/{userId}")
  public ResponseEntity<ResponseDto<List<SimulationResultResponseDto>>> getSimulationHistory(
      @PathVariable("userId") UUID userId, @LoginUser UUID loginUserId) {
    List<SimulationResultResponseDto> result =
        simulationService.getSimulationHistoryByUserId(userId, loginUserId);
    return ResponseDto.success(HttpStatus.OK, "해당 사용자의 시뮬레이션 결과를 성공적으로 조회했습니다.", result);
  }

  /**
   * 특정 시뮬레이션의 세부 결과를 조회
   *
   * @param simulAttemptId 시뮬레이션 ID
   * @param userId 현재 로그인된 사용자 ID
   * @return 시뮬레이션 결과 세부 정보 반환
   */
  @Operation(summary = "시뮬레이션 기록 상세 조회", description = "특정 시뮬레이션 상세 기록을 조회합니다.")
  @GetMapping("/attempts/{simulAttemptId}/result")
  public ResponseEntity<ResponseDto<SimulationResultDetailResponseDto>>
      getSimulationHistoryBySimulAttemptId(
          @PathVariable("simulAttemptId") UUID simulAttemptId, @LoginUser UUID userId) {
    SimulationResultDetailResponseDto result =
        simulationService.getSimulationDetail(simulAttemptId, userId);
    return ResponseDto.success(HttpStatus.OK, "해당 시뮬레이션 결과를 성공적으로 조회했습니다.", result);
  }

  /**
   * 특정 유저의 시뮬레이션 평가 점수 조회
   *
   * @param targetUserId 조회하려는 유저의 usrId
   * @param currentUserId 현재 로그인한 유저의 userId
   * @return 평가 점수 리스트 반환
   */
  @Operation(summary = "시뮬레이션 평가 점수 조회", description = "특정 회원의 시뮬레이션 평가 점수를 조회합니다.")
  @GetMapping("/scores/{userId}")
  public ResponseEntity<ResponseDto<SimulationScoreResponseDto>> getSimulationScores(
      @PathVariable("userId") UUID targetUserId, @LoginUser UUID currentUserId) {
    SimulationScoreResponseDto scores =
        simulationService.getSimulationScores(targetUserId, currentUserId);
    return ResponseDto.success(HttpStatus.OK, "평가 점수를 성공적으로 조회했습니다.", scores);
  }
}
