package com.ssafy.ipv6.backend.domain.statistic.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.statistic.dto.response.LearningStatisticsResponseDto;
import com.ssafy.ipv6.backend.domain.statistic.service.LearningStatisticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@Tag(name = "Statistics", description = "학습 통계 API")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/learning-statistics")
public class LearningStatisticsController {

    private final LearningStatisticsService learningStatisticsService;

    @Operation(summary = "사용자 학습 통계 조회", description = "사용자의 학습 통계를 조회할 수 있습니다.")
    @GetMapping("/{userId}")
    public ResponseEntity<ResponseDto<LearningStatisticsResponseDto>> getLearningStatistics(
        @LoginUser LoginUserDto loginUser,
        @PathVariable UUID userId
    ) {
        LearningStatisticsResponseDto response = learningStatisticsService.getLearningStatistics(loginUser, userId);

        return ResponseDto.success(HttpStatus.OK, "사용자 학습 통계 조회에 성공했습니다.", response);
    }

}
