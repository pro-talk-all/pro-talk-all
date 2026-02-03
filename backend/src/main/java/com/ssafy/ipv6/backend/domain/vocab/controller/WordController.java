package com.ssafy.ipv6.backend.domain.vocab.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.StudyWordListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.service.WordImportService;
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
    private final WordImportService wordImportService;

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
    public ResponseEntity<ResponseDto<Void>> getLanguages() {
        wordService.getLanguages();
        return ResponseDto.success(HttpStatus.OK, "언어 정보 조회에 성공했습니다.", null);
    }

    @PostMapping("/openapi/krdict/import")
    public ResponseEntity<ResponseDto<Void>> importWordsFromKrDict() {
        wordImportService.importWords();
        return ResponseDto.success(HttpStatus.CREATED, "단어 가져오기 작업이 시작되었습니다.", null);
    }
}
