package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.domain.vocab.dto.response.VocabTestResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.TestChoiceEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.TestQuestionEntity;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

final class VocabTestQuestionResponseFactory {

  private VocabTestQuestionResponseFactory() {}

  static VocabTestResponseDto from(List<TestQuestionEntity> testData, Integer count) {
    List<TestQuestionEntity> selectedQuestions = selectQuestions(testData, count);
    List<VocabTestResponseDto.ItemDto> items =
        selectedQuestions.stream().map(VocabTestQuestionResponseFactory::toItemDto).toList();

    return VocabTestResponseDto.builder().totalCount((long) testData.size()).items(items).build();
  }

  private static List<TestQuestionEntity> selectQuestions(
      List<TestQuestionEntity> data, Integer count) {
    if (count == null || count <= 0) {
      return data;
    }

    List<TestQuestionEntity> shuffled = new ArrayList<>(data);
    Collections.shuffle(shuffled);
    return shuffled.subList(0, Math.min(count, shuffled.size()));
  }

  private static VocabTestResponseDto.ItemDto toItemDto(TestQuestionEntity entity) {
    return VocabTestResponseDto.ItemDto.builder()
        .testQuestionId(entity.getTestQuestionId())
        .testQuestion(entity.getTestQuestion())
        .testQuestionContent(entity.getTestQuestionContent())
        .correctAnswer(entity.getCorrectAnswer())
        .choices(
            entity.getChoices().stream()
                .map(VocabTestQuestionResponseFactory::toChoiceDto)
                .toList())
        .build();
  }

  private static VocabTestResponseDto.ChoiceDto toChoiceDto(TestChoiceEntity choice) {
    return VocabTestResponseDto.ChoiceDto.builder()
        .testChoiceNum(choice.getTestChoiceNum())
        .testChoiceContent(choice.getTestChoiceContent())
        .build();
  }
}
