package com.ssafy.ipv6.backend.domain.ai.client;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.ai.entity.AiTaskType;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

@Component
@RequiredArgsConstructor
public class GmsClient {

  private static final String CLAUDE_MODEL = "claude-3-7-sonnet-latest";
  private static final String ANTHROPIC_VERSION = "2023-06-01";

  @Value("${gms.api.key}")
  private String apiKey;

  @Value("${gms.api.url}")
  private String apiUrl;

  @Value("${gms.api.feedback.url}")
  private String feedbackApiUrl;

  private final RestTemplate restTemplate;
  private final ObjectMapper mapper;

  public String callGmsApi(String prompt, AiTaskType taskType) {
    boolean isClaudeMode = taskType == AiTaskType.ANALYZE;
    String selectedUrl = isClaudeMode ? feedbackApiUrl : apiUrl + "?key=" + apiKey;

    // 문제 생성 - gemini-2.0-flash-lite (응답 시간 단축)
    // 피드백 생성 - claude-3-7 sonnet-latest (응답 퀄리티 향상)
    // 모드에 맞게 요청 경로 설정
    HttpHeaders headers = createHeaders(isClaudeMode);
    Map<String, Object> body = createRequestBody(prompt, isClaudeMode);
    HttpEntity<Object> entity = new HttpEntity<>(body, headers);

    try {
      String rawResponse = restTemplate.postForObject(selectedUrl, entity, String.class);
      if (rawResponse == null || rawResponse.isBlank()) {
        throw new CustomException(ErrorCode.AI_EMPTY_RESPONSE);
      }

      JsonNode root = mapper.readTree(rawResponse);
      String resultText = extractResultText(root, isClaudeMode);

      if (resultText == null || resultText.isBlank()) {
        throw new CustomException(ErrorCode.AI_EMPTY_RESPONSE);
      }

      return stripJsonFence(resultText);
    } catch (CustomException e) {
      throw e;
    } catch (JsonProcessingException | RestClientException e) {
      throw new CustomException(ErrorCode.AI_INTERNAL_SERVER_ERROR);
    }
  }

  private HttpHeaders createHeaders(boolean isClaudeMode) {
    HttpHeaders headers = new HttpHeaders();
    headers.setContentType(MediaType.APPLICATION_JSON);

    if (isClaudeMode) {
      headers.set("x-api-key", apiKey);
      headers.set("anthropic-version", ANTHROPIC_VERSION);
    }

    return headers;
  }

  private Map<String, Object> createRequestBody(String prompt, boolean isClaudeMode) {
    if (isClaudeMode) {
      return Map.of(
          "model",
          CLAUDE_MODEL,
          "max_tokens",
          1024,
          "messages",
          List.of(Map.of("role", "user", "content", prompt)));
    }

    return Map.of("contents", List.of(Map.of("parts", List.of(Map.of("text", prompt)))));
  }

  private String extractResultText(JsonNode root, boolean isClaudeMode) {
    if (isClaudeMode) {
      return root.path("content").path(0).path("text").asText(null);
    }

    return root.path("candidates")
        .path(0)
        .path("content")
        .path("parts")
        .path(0)
        .path("text")
        .asText(null);
  }

  private String stripJsonFence(String resultText) {
    return resultText.replaceAll("(?s)^\\s*```json\\s*|\\s*```\\s*$", "").trim();
  }
}
