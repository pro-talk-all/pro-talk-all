package com.ssafy.ipv6.backend.domain.ai.client;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class GmsClient { // 외부 서버 (GMS)와 통신하는 코드를 담은 컴포넌트

    @Value("${gms.api.key}")
    private String apiKey;

    @Value("${gms.api.url}") // 모델 선정 후 추가 필요
    private String apiUrl;

    private final RestTemplate restTemplate;

    // Gms AI로 prompt 전송하여 응답 받아오는 메서드
    public String callGmsApi(String prompt){

        // 일단 제미나이 형식으로
        String urlWithKey = apiUrl + "?key=" + apiKey;

        // 헤더
        HttpHeaders headers = new org.springframework.http.HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        // 바디
        Map<String, Object> body = new HashMap<>();
        Map<String, Object> textPart = new HashMap<>();
        textPart.put("text", prompt); // {"text": "사용자 질문"}

        Map<String, Object> contentPart = new HashMap<>();
        contentPart.put("parts", java.util.Collections.singletonList(textPart)); // textPart 를 담은 리스트를 생성
        // {"parts": [{"text": "사용자 질문"}]}

        // 요청 형식에 맞게 중첩된 구조의 JSON 을 만들어준다.
        body.put("contents", java.util.Collections.singletonList(contentPart)); // {"contents": [{"parts": [...]}]}

        // HttpEntity
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

        // postForObjecct 메서드를 이용해 호출
        try {
            String rawResponse = restTemplate.postForObject(urlWithKey, entity, String.class);

            // JSON Node 로 응답에서 text 만 추출
            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(rawResponse);

            // Gemini 응답 계층 구조: candidates[0].content.parts[0].text
            return root.path("candidates").get(0)
                    .path("content")
                    .path("parts").get(0)
                    .path("text").asText(); // text 만 뽑아 반환

        } catch (HttpStatusCodeException e){
            // 4xx, 5xx
            throw new CustomException(ErrorCode.AI_INTERNAL_SERVER_ERROR);

        } catch (ResourceAccessException e) {
            // 타임아웃은 UX 를 위해 구분
            throw new CustomException(ErrorCode.AI_TIMEOUT_ERROR);

        } catch (Exception e) {
            // 그 외는 '공통 서버 에러'로 처리, DB 에러 아님
            throw new CustomException(ErrorCode.AI_INTERNAL_SERVER_ERROR);
        }

    }

}
