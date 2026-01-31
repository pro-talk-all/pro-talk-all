package com.ssafy.ipv6.backend.domain.statistic.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.statistic.dto.response.LearningStatisticsResponseDto;
import com.ssafy.ipv6.backend.domain.statistic.service.LearningStatisticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/learning-statistics")
public class LearningStatisticsController {

    private final LearningStatisticsService learningStatisticsService;

    @GetMapping("/{userId}")
    public ResponseEntity<ResponseDto<LearningStatisticsResponseDto>> getLearningStatistics(
        @LoginUser LoginUserDto loginUser,
        @PathVariable UUID userId
    ) {
        LearningStatisticsResponseDto response = learningStatisticsService.getLearningStatistics(loginUser, userId);

        return ResponseDto.success(HttpStatus.OK, "사용자 학습 통계 조회에 성공했습니다.", response);
    }

}
