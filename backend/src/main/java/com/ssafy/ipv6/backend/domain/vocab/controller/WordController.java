package com.ssafy.ipv6.backend.domain.vocab.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.StudyWordListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.service.WordService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import java.util.UUID;

@RestController
@Tag(name = "Word", description = "단어 API")
@RequestMapping("/vocab")
@RequiredArgsConstructor
public class WordController {

    private final WordService wordService;

    @Operation(summary = "단어 조회", description = "단어장 생성 전 모든 단어를 조회하거나 단어 검색 결과를 조회합니다.")
    @GetMapping("/words")
    public ResponseEntity<ResponseDto<WordSearchListResponseDto>> search(
            @RequestParam(required = false) String keyword) {
        List<WordSearchResponseDto> words = wordService.search(keyword);

        return ResponseDto.success(HttpStatus.OK, "단어 조회에 성공했습니다.", WordSearchListResponseDto.from(words));
    }

    @Operation(summary = "단어장 학습을 위한 단어 조회", description = "구독한 단어장의 학습용 단어 목록을 조회합니다.")
    @GetMapping("/my/decks/{subscriptionId}/words")
    public ResponseEntity<ResponseDto<StudyWordListResponseDto>> searchDeckStudyWords(
        @LoginUser UUID userId,
        @PathVariable UUID subscriptionId
    ) {
       StudyWordListResponseDto words = wordService.getStudyWords(userId, subscriptionId);

       return ResponseDto.success(HttpStatus.OK, "학습 단어 조회에 성공했습니다.", words);
    }

    @PostMapping("/openapi/kli/words")
    public ResponseEntity<ResponseDto<Void>> getLanguages(@LoginUser LoginUser loginUser) {
        if(loginUser.)
        wordService.getLanguages();

        return ResponseDto.success(HttpStatus.OK, "언어 정보 조회에 성공했습니다.", null);
    }

    @Operation(summary = "단어 추가를 위한 언어 정보 나눔터 온용어 조회", description = "단어 추가를 위한 언어 정보 나눔터 온용어 조회합니다.")
    @PostMapping("/openapi/krdict/words")
    public ResponseEntity<ResponseDto<List<LanguageResponseDto>>> getLanguages() {
        List<LanguageResponseDto> languages = wordService.getLanguages();

        return ResponseDto.success(HttpStatus.OK, "언어 정보 조회에 성공했습니다.", languages);
    }
}
