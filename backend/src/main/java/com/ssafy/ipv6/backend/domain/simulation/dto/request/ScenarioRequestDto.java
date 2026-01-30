package com.ssafy.ipv6.backend.domain.simulation.dto.request;

import com.ssafy.ipv6.backend.domain.simulation.entity.enums.DifficultyLevel;
import com.ssafy.ipv6.backend.domain.simulation.entity.enums.ScenarioCategory;
import com.ssafy.ipv6.backend.domain.simulation.entity.enums.ScenarioChannel;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Schema(description = "시나리오 조회 요청 정보")
public class ScenarioRequestDto { // 시나리오 조회 시 사용하는 요청 DTO
    @Schema(description = "시나리오 카테고리 (null 허용)", defaultValue = "NEW_EMPLOYEE")
    private ScenarioCategory category;

    @Schema(description = "시나리오 채널 (null 허용)", defaultValue = "MESSENGER")
    private ScenarioChannel channel;

    @Schema(description = "시나리오 난이도 (null 허용)", defaultValue = "EASY")
    private DifficultyLevel difficultyLevel;
}
