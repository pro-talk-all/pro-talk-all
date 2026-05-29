package com.ssafy.ipv6.backend.domain.simulation.dto.request;

import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.EMAIL_MESSAGE;
import static com.ssafy.ipv6.backend.common.validation.ValidationPatterns.EMAIL_PATTERN;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SimulationRequestDto {

  @NotNull(message = "시나리오 ID는 필수입니다.")
  private UUID scenarioId;

  @NotBlank(message = "메일 채널은 제목이 필수입니다.")
  @Size(max = 255, message = "메일 제목은 최대 255자까지 가능합니다.")
  private String userSubject;

  private List<@Pattern(regexp = EMAIL_PATTERN, message = EMAIL_MESSAGE) String> userRecipients;

  private List<@Pattern(regexp = EMAIL_PATTERN, message = EMAIL_MESSAGE) String> userCc;

  private List<@Pattern(regexp = EMAIL_PATTERN, message = EMAIL_MESSAGE) String> userBcc;

  private String recipientRole;

  private String attachmentTitle;

  private String simulQuestion;

  @NotBlank(message = "본문 내용은 필수입니다.")
  @Size(min = 10, message = "작성 내용은 최소 10자 이상이어야 합니다.")
  private String inputContent;

  private LocalDateTime studiedAt;

  private int studyDuration; // 학습시간
}
