package com.ssafy.ipv6.backend.domain.vocab.controller;

import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.service.WordService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "Word", description = "단어 API")
@RequestMapping("/api/v1/vocab")
@RequiredArgsConstructor
public class WordController {

    private final WordService wordService;

    @Operation(summary = "단어 조회", description = "단어장 생성 전 모든 단어를 조회하거나 단어 검색 결과를 조회합니다.")
    @GetMapping("/words")
    public ResponseEntity<ResponseDto<WordSearchListResponseDto>> search(
        @RequestParam(required = false) String keyword
    ) {
        List<WordSearchResponseDto> words = wordService.search(keyword);

        return ResponseDto.success(HttpStatus.OK, "단어 조회에 성공했습니다.", WordSearchListResponseDto.from(words));
    }
}
