package com.ssafy.ipv6.backend.simulation.controller;

//import com.ssafy.ipv6.backend.simulation.dto.request.ScenarioRequestDTO;
//import com.ssafy.ipv6.backend.simulation.dto.response.ScenarioResponseDTO;
//import com.ssafy.ipv6.backend.simulation.service.SimulationService;
import com.ssafy.ipv6.backend.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.dto.ResponseDto;
import com.ssafy.ipv6.backend.simulation.dto.request.ScenarioRequestDto;
import com.ssafy.ipv6.backend.simulation.dto.response.ScenarioResponseDto;
import com.ssafy.ipv6.backend.simulation.service.SimulationService;
import io.swagger.v3.oas.annotations.Operation;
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
}
