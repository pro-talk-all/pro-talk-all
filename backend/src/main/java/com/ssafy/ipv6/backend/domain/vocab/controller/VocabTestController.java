package com.ssafy.ipv6.backend.domain.vocab.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.VocabTestRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.VocabTestResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.VocabTestSubmitResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.service.VocabTestService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@Tag(name = "VocabTest", description = "단어장 테스트 API")
@RequestMapping("/api/v1/vocab/decks")
@RequiredArgsConstructor
public class VocabTestController {

    private final VocabTestService vocabTestService;

    @Operation(summary = "단어 테스트 데이터 조회 (전체)", description = "단어장의 전체 테스트 데이터를 조회합니다.")
    @GetMapping("/{deckId}/test")
    public ResponseEntity<ResponseDto<VocabTestResponseDto>> getTestAll(@PathVariable("deckId") UUID deckId,
                                                                        @LoginUser LoginUserDto loginUserDto
                                                                        ) {
        VocabTestResponseDto dto = vocabTestService.getTestList(deckId, loginUserDto, 0);
        return ResponseDto.success(HttpStatus.OK, "단어장 테스트 데이터 전체 조회를 성공했습니다.", dto);
    }

    @Operation(summary = "단어 테스트 데이터 조회 (랜덤)", description = "단어장의 테스트 데이터를 원하는 개수만큼 무작위로 조회합니다.")
    @GetMapping("/{deckId}/test/random")
    public ResponseEntity<ResponseDto<VocabTestResponseDto>> getTestRandom(
                                                            @PathVariable("deckId") UUID deckId,
                                                            @LoginUser LoginUserDto loginUserDto,
                                                            @RequestParam("count")Integer count){
        VocabTestResponseDto dto = vocabTestService.getTestList(deckId, loginUserDto, count);
        return ResponseDto.success(HttpStatus.OK, "단어장 테스트 데이터 랜덤 조회를 성공했습니다.", dto);
    }

    @Operation(summary = "단어 테스트 데이터 제출", description = "단어장의 테스트 데이터를 제출합니다.")
    @PostMapping("/{deckId}/test")
    public ResponseEntity<ResponseDto<VocabTestSubmitResponseDto>> submitTestResult(@PathVariable("deckId") UUID deckId,
                                              @LoginUser LoginUserDto user,
                                              @RequestBody@Valid VocabTestRequestDto dto){
        VocabTestSubmitResponseDto result = vocabTestService.submitTestResult(user, deckId, dto);
        return ResponseDto.success(HttpStatus.CREATED, "단어장 테스트 데이터를 성공적으로 등록했습니다.", result);
    }
}

