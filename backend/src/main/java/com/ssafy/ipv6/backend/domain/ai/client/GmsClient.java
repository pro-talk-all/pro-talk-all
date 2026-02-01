package com.ssafy.ipv6.backend.domain.ai.client;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class GmsClient {

    @Value("${gms.api.key}")
    private String apiKey;
    @Value("${gms.api.url}")
    private String apiUrl;
    @Value("${gms.api.feedback.url}")
    private String feedbackApiUrl;

    private final RestTemplate restTemplate;
    private final ObjectMapper mapper = new ObjectMapper();

    public String callGmsApi(String prompt, String serviceMode) {
        boolean isClaudeMode = serviceMode.equals("ANALYZE");
        String url = apiUrl + "?key=" + apiKey;
        String selectedUrl = isClaudeMode ? feedbackApiUrl : url;

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        // 문제 생성 - gemini-2.0-flash-lite (응답 시간 단축)
        // 피드백 생성 - claude-3-7 sonnet-latest (응답 퀄리티 향상)
        // 모드에 맞게 요청 경로 설정
        if (isClaudeMode) {
            headers.set("x-api-key", apiKey);
            headers.set("anthropic-version", "2023-06-01"); // 필수 버전
        }
        // 바디 설정
        Map<String, Object> body;
        if (isClaudeMode) {
            body = Map.of(
                    "model", "claude-3-7-sonnet-latest",
                    "max_tokens", 1024,
                    "messages", List.of(Map.of("role", "user", "content", prompt))
            );
        } else {
            // 제미나이 규격에 맞게 설정
            body = Map.of("contents", List.of(
                    Map.of("parts", List.of(Map.of("text", prompt)))
            ));
        }

        HttpEntity<Object> entity = new HttpEntity<>(body, headers);

        try {
            String rawResponse = restTemplate.postForObject(selectedUrl, entity, String.class);

            JsonNode root = mapper.readTree(rawResponse);

            // 응답 파싱 (모드에 따라 경로 변경)
            String resultText;
            if (isClaudeMode) {
                // Claude 응답 구조: root.path("content").get(0).path("text")
                resultText = root.path("content").get(0).path("text").asText();
            } else {
                // Gemini 응답 경로: candidates[0].content.parts[0].text
                resultText = root.path("candidates").get(0).path("content").path("parts").get(0).path("text").asText();
            }

            if (resultText == null || resultText.isBlank()) {
                throw new CustomException(ErrorCode.AI_EMPTY_RESPONSE);
            }

            return resultText.replaceAll("(?s)^\\s*```json\\s*|\\s*```\\s*$", "").trim();
        } catch (HttpStatusCodeException e) {
            throw new CustomException(ErrorCode.AI_INTERNAL_SERVER_ERROR);
        } catch (Exception e) {
            throw new CustomException(ErrorCode.AI_INTERNAL_SERVER_ERROR);
        }
    }
}
