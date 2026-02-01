package com.ssafy.ipv6.backend.domain.vocab.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.MyDeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckCreateResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.service.DeckService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@Tag(name = " Deck", description = "단어장 API")
@RequestMapping("/api/v1/vocab")
@RequiredArgsConstructor
public class DeckController {

    private final DeckService deckService;

    @Operation(summary = "단어장 생성", description = "서비스관리자 또는 기업관리자일 경우 단어장을 생성합니다.")
    @PostMapping("/decks")
    public ResponseEntity<ResponseDto<DeckCreateResponseDto>> createDeck(
            @LoginUser LoginUserDto loginUser,
            @Valid @RequestBody DeckCreateRequestDto request
        ) {

        return ResponseDto.success(HttpStatus.OK, "단어장 생성에 성공했습니다.", deckService.createDeck(loginUser, request));
    }

    @Operation(summary = "학습 가능 단어장 목록 조회", description = "사용자에 해당되는 학습 단어장 목록을 조회합니다.")
    @GetMapping("/decks")
    public ResponseEntity<ResponseDto<DeckSearchListResponseDto>> searchAllDecks(@LoginUser LoginUserDto loginUser) {
        DeckSearchListResponseDto decks = deckService.searchAccessibleDecks(loginUser);

        return ResponseDto.success(HttpStatus.OK, "학습 가능 단어장 목록 조회에 성공했습니다.", decks);
    }

    @Operation(summary = "단어장 구독", description = "단어장을 구독하여 내 단어장 목록에 추가합니다.")
    @PostMapping("/my/decks")
    public ResponseEntity<ResponseDto<UUID>> createMyDeck(
        @Valid @RequestBody MyDeckCreateRequestDto request,
        @LoginUser UUID userId
        ) {
        UUID deckId = deckService.subscribeDeck(userId, request);
        return ResponseDto.success(HttpStatus.OK, "내 단어장 추가에 성공했습니다.", deckId);
    }

    @Operation(summary = "단어장 구독 목록 조회", description = "구독한 단어장 목록을 조회할 수 있습니다.")
    @GetMapping("/my/decks")
    public ResponseEntity<ResponseDto<DeckSearchListResponseDto>> searchMyDecks(
        @LoginUser UUID userId
    ) {
        DeckSearchListResponseDto decks = deckService.searchSubscribedDecks(userId);
        return ResponseDto.success(HttpStatus.OK, "내 단어장 목록 조회에 성공했습니다.", decks);
    }

    @DeleteMapping("/my/decks/{deckId}")
    public ResponseEntity<ResponseDto<Void>> unsubscribeDeck(@LoginUser UUID userId, @PathVariable UUID deckId) {
        deckService.unsubscribeDeck(userId, deckId);
        return ResponseDto.success(HttpStatus.OK, "단어장 구독 취소에 성공했습니다.", null);
    }
}
