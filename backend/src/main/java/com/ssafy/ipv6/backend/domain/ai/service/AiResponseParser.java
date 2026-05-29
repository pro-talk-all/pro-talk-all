package com.ssafy.ipv6.backend.domain.ai.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.ai.dto.response.FeedbackResponseDto;
import java.util.Arrays;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AiResponseParser {

  private final ObjectMapper objectMapper;

  List<String> parseRequirements(String cleanedResponse) {
    validateAiResponse(cleanedResponse);

    try {
      JsonNode rootNode = objectMapper.readTree(cleanedResponse);
      JsonNode reqNode = rootNode.path("requirements");

      if (reqNode.isMissingNode() || reqNode.isNull()) {
        throw new CustomException(ErrorCode.AI_EMPTY_RESPONSE);
      }

      String requirementsStr = reqNode.isTextual() ? reqNode.asText() : reqNode.toString();

      return Arrays.stream(requirementsStr.split("\\\\n|\\n"))
          .map(String::trim)
          .filter(line -> !line.isEmpty())
          .toList();
    } catch (CustomException e) {
      throw e;
    } catch (JsonProcessingException e) {
      throw new CustomException(ErrorCode.AI_INTERNAL_SERVER_ERROR);
    }
  }

  FeedbackResponseDto parseFeedbackResponse(String jsonResponse) {
    validateAiResponse(jsonResponse);

    try {
      return objectMapper.readValue(jsonResponse, FeedbackResponseDto.class);
    } catch (JsonProcessingException e) {
      throw new CustomException(ErrorCode.AI_INTERNAL_SERVER_ERROR);
    }
  }

  private void validateAiResponse(String response) {
    if (response == null || response.isBlank()) {
      throw new CustomException(ErrorCode.AI_EMPTY_RESPONSE);
    }
  }
}
