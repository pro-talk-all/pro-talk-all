package com.ssafy.ipv6.backend.domain.simulation.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.request.SimulationRequestDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.ScenarioResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.dto.response.SimulationResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.service.SimulationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@Tag(name = "Simulation", description = "시뮬레이션 API")
@RequiredArgsConstructor
@RequestMapping("/api/v1/simulations")
public class SimulationController {

    private final SimulationService simulationService;

    /**
     * 조건별 시나리오 목록 조회
     * @param dto 검색 필터(카테고리, 채널, 난이도 등)
     * @param userId 로그인한 사용자 ID
     * @return 시나리오 목록 응답
     */
    @Operation(summary = "시나리오 조회", description = "이용 가능한 시나리오를 조회합니다.")
    @GetMapping("/scenarios")
    public ResponseEntity<ResponseDto<List<ScenarioResponseDto>>> getScenarios(@Valid @ModelAttribute ScenarioRequestDto dto,
                                                                               @LoginUser UUID userId){
        List<ScenarioResponseDto> scenarios = simulationService.getScenarios(userId, dto);
        return ResponseDto.success(HttpStatus.OK, "시나리오를 성공적으로 조회했습니다.", scenarios);
    }

    /**
     * 시뮬레이션 수행 후 결과 저장
     * @param dto 시뮬레이션 시도 내용
     * @param userId 로그인한 사용자 ID
     * @return 시뮬레이션 결과 (답장) 응답
     */
    @Operation(summary = "시뮬레이션 수행 후 저장", description = "시뮬레이션을 수행 후 결과를 저장합니다.")
    @PostMapping("/attempts")
    public ResponseEntity<ResponseDto<SimulationResponseDto>> submitSimulationAttempt(
                                    @Valid @RequestBody SimulationRequestDto dto,
                                    @Parameter(hidden = true) @LoginUser UUID userId){ // @Parameter 는 swagger 테스트용
        // 시뮬레이션 수행 결과 등록 후 응답
        SimulationResponseDto result = simulationService.submitSimulationAttemptWithAi(dto, userId);
        return ResponseDto.success(HttpStatus.CREATED, "시뮬레이션을 성공적으로 완료했습니다.", result);
    }

}
