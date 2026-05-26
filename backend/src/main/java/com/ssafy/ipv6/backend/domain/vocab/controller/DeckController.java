package com.ssafy.ipv6.backend.domain.vocab.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.AdminDeckUpdateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckUpdateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.MyDeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckCreateResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckEditResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.service.DeckService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@Tag(name = " Deck", description = "단어장 API")
@RequestMapping("/vocab")
@RequiredArgsConstructor
public class DeckController {

  private final DeckService deckService;

  @Operation(summary = "단어장 생성", description = "서비스관리자 또는 기업관리자일 경우 단어장을 생성합니다.")
  @PostMapping("/decks")
  public ResponseEntity<ResponseDto<DeckCreateResponseDto>> createDeck(
      @LoginUser LoginUserDto loginUser, @Valid @RequestBody DeckCreateRequestDto request) {

    return ResponseDto.success(
        HttpStatus.OK, "단어장 생성에 성공했습니다.", deckService.createDeck(loginUser, request));
  }

  @Operation(summary = "학습 가능 단어장 목록 조회", description = "사용자에 해당되는 학습 단어장 목록을 조회합니다.")
  @GetMapping("/decks")
  public ResponseEntity<ResponseDto<DeckSearchListResponseDto>> searchAllDecks(
      @LoginUser LoginUserDto loginUser) {
    DeckSearchListResponseDto decks = deckService.searchAccessibleDecks(loginUser);

    return ResponseDto.success(HttpStatus.OK, "학습 가능 단어장 목록 조회에 성공했습니다.", decks);
  }

  @Operation(summary = "단어장 구독", description = "단어장을 구독하여 내 단어장 목록에 추가합니다.")
  @PostMapping("/my/decks")
  public ResponseEntity<ResponseDto<UUID>> createMyDeck(
      @Valid @RequestBody MyDeckCreateRequestDto request, @LoginUser UUID userId) {
    UUID deckId = deckService.subscribeDeck(userId, request);
    return ResponseDto.success(HttpStatus.OK, "내 단어장 추가에 성공했습니다.", deckId);
  }

  @Operation(summary = "단어장 구독 목록 조회", description = "구독한 단어장 목록을 조회할 수 있습니다.")
  @GetMapping("/my/decks")
  public ResponseEntity<ResponseDto<DeckSearchListResponseDto>> searchMyDecks(
      @LoginUser UUID userId) {
    DeckSearchListResponseDto decks = deckService.searchSubscribedDecks(userId);
    return ResponseDto.success(HttpStatus.OK, "내 단어장 목록 조회에 성공했습니다.", decks);
  }

  @Operation(summary = "단어장 구독 취소", description = "단어장 구독을 취소합니다.")
  @DeleteMapping("/my/decks/{deckId}")
  public ResponseEntity<ResponseDto<Void>> unsubscribeDeck(
      @LoginUser UUID userId, @PathVariable UUID deckId) {
    deckService.unsubscribeDeck(userId, deckId);
    return ResponseDto.success(HttpStatus.OK, "단어장 구독 취소에 성공했습니다.", null);
  }

  @Operation(summary = "단어장 수정 화면 진입 시 단어 목록 조회", description = "단어장 수정 화면 진입 시 단어 목록을 조회합니다.")
  @GetMapping("my/decks/{subscriptionId}/words/edit")
  public ResponseEntity<ResponseDto<DeckEditResponseDto>> getDeckWordsEdit(
      @LoginUser UUID userId, @PathVariable UUID subscriptionId) {
    DeckEditResponseDto deckLists = deckService.getDeckEditInfo(subscriptionId, userId);

    return ResponseDto.success(HttpStatus.OK, "학습 할 단어장 수정 정보 조회에 성공했습니다.", deckLists);
  }

  @Operation(summary = "단어장 수정 - 단어 목록 수정", description = "단어장 수정 시 단어 목록을 수정합니다.")
  @PutMapping("my/decks/{subscriptionId}/words")
  public ResponseEntity<ResponseDto<Void>> updateDeckWords(
      @LoginUser UUID userId,
      @PathVariable UUID subscriptionId,
      @RequestBody DeckUpdateRequestDto request) {
    deckService.updateDeckWords(subscriptionId, userId, request);

    return ResponseDto.success(HttpStatus.OK, "단어장 수정에 성공했습니다.", null);
  }

  @Operation(
      summary = "관리자 단어장 수정 화면 진입 시 단어 목록 조회",
      description = "관리자 단어장 수정 화면 진입 시 단어 목록을 조회합니다.")
  @GetMapping("admin/decks/{deckId}/edit")
  public ResponseEntity<ResponseDto<DeckEditResponseDto>> getAdminDeckEditWords(
      @PathVariable UUID deckId) {
    DeckEditResponseDto deckList = deckService.getAdminDeckEditInfo(deckId);

    return ResponseDto.success(HttpStatus.OK, "관리자 단어장 수정 정보 조회에 성공했습니다.", deckList);
  }

  @Operation(summary = "관리자 단어장 수정", description = "관리자가 단어장을 수정합니다.")
  @PutMapping("/admin/decks/{deckId}")
  public ResponseEntity<ResponseDto<Void>> updateAdminDeck(
      @PathVariable UUID deckId, @RequestBody AdminDeckUpdateRequestDto request) {
    deckService.updateAdminDeck(deckId, request);
    return ResponseDto.success(HttpStatus.OK, "관리자 단어장 수정에 성공했습니다.", null);
  }

  @Operation(summary = "구독한 단어장 동기화", description = "사용자가 구독한 단어장을 조회 전 동기화합니다.")
  @PostMapping("/my/decks/{subscriptionId}/sync")
  public ResponseEntity<ResponseDto<Void>> syncMyDeck(
      @LoginUser UUID userId, @PathVariable UUID subscriptionId) {
    boolean synced = deckService.syncMyDeck(userId, subscriptionId);

    if (!synced) { // 이미 최신이라면
      return ResponseDto.success(HttpStatus.NO_CONTENT, "동기화 내용이 없습니다.", null);
    }

    return ResponseDto.success(HttpStatus.OK, "단어장 동기화가 완료되었습니다.", null);
  }

  @Operation(summary = "관리자 단어장 목록 조회", description = "관리자가 단어장 목록을 조회합니다.")
  @GetMapping("/admin/decks")
  public ResponseEntity<ResponseDto<DeckSearchListResponseDto>> searchAdminDecks(
      @LoginUser LoginUserDto loginUser) {
    return ResponseDto.success(
        HttpStatus.OK, "관리자 단어장 목록 조회에 성공했습니다.", deckService.searchAdminDecks(loginUser));
  }

  @Operation(summary = "학습 가능 단어장 단어 목록 조회", description = "학습 가능 단어장 단어 목록을 조회합니다.")
  @GetMapping("/decks/{deckId}")
  public ResponseEntity<ResponseDto<WordSearchListResponseDto>> searchDeckWords(
      @PathVariable UUID deckId) {
    return ResponseDto.success(
        HttpStatus.OK, "학습 가능 단어장 단어 목록 조회에 성공했습니다.", deckService.getWords(deckId));
  }
}
