package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.AdminDeckUpdateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckUpdateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.MyDeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckCreateResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckEditResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.WordSearchListResponseDto;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class DeckServiceImpl implements DeckService {

  private final DeckCreator deckCreator;
  private final DeckReader deckReader;
  private final DeckSubscriptionManager deckSubscriptionManager;
  private final DeckAdminEditor deckAdminEditor;
  private final UserDeckEditor userDeckEditor;

  /**
   * 단어장 생성
   *
   * @param loginUser 사용자 정보
   * @param request 단어장 생성 요청 정보
   * @return 생성된 단어장 정보
   */
  @Transactional
  public DeckCreateResponseDto createDeck(LoginUserDto loginUser, DeckCreateRequestDto request) {
    return deckCreator.create(loginUser, request);
  }

  /**
   * 사용자가 접근 가능한 단어장 리스트 조회
   *
   * @param loginUser 사용자 정보
   * @return 접근 가능한 단어장 리스트
   */
  @Transactional(readOnly = true)
  public DeckSearchListResponseDto searchAccessibleDecks(LoginUserDto loginUser) {
    return deckReader.searchAccessibleDecks(loginUser);
  }

  /**
   * 단어장 구독
   *
   * @param userId 사용자 정보
   * @param request 구독할 단어장 UUID를 담은 request
   * @return 구독한 단어장 UUID
   */
  @Transactional
  public UUID subscribeDeck(UUID userId, MyDeckCreateRequestDto request) {
    return deckSubscriptionManager.subscribe(userId, request);
  }

  /**
   * 구독한 단어장 목록 조회
   *
   * @param userId 사용자 정보
   * @return 구독한 단어장 목록
   */
  @Transactional(readOnly = true)
  public DeckSearchListResponseDto searchSubscribedDecks(UUID userId) {
    return deckReader.searchSubscribedDecks(userId);
  }

  /**
   * 단어장 구독 취소
   *
   * @param userId 사용자 정보
   * @param deckId 단어장 정보
   */
  @Transactional
  public void unsubscribeDeck(UUID userId, UUID deckId) {
    deckSubscriptionManager.unsubscribe(userId, deckId);
  }

  /**
   * 단어장 수정 시 단어 목록 조회
   *
   * @param subscriptionId 구독한 단어장 정보
   * @param userId 사용자 정보
   * @return 단어 목록들
   */
  @Transactional(readOnly = true)
  public DeckEditResponseDto getDeckEditInfo(UUID subscriptionId, UUID userId) {
    return userDeckEditor.getEditInfo(subscriptionId, userId);
  }

  /**
   * 구독한 단어장 수정 - 단어 목록 수정
   *
   * @param userId 사용자 정보
   * @param subscriptionId 구독한 단어장 정보
   * @param request 수정할 단어 목록 정보
   */
  @Transactional
  public void updateDeckWords(UUID subscriptionId, UUID userId, DeckUpdateRequestDto request) {
    userDeckEditor.updateWords(subscriptionId, userId, request);
  }

  /**
   * 관리자 단어장 수정 시 단어 목록 조회
   *
   * @param deckId 단어장 정보
   * @return 단어 목록을 포함한 단어장 정보
   */
  @Transactional(readOnly = true)
  public DeckEditResponseDto getAdminDeckEditInfo(UUID deckId) {
    return deckAdminEditor.getEditInfo(deckId);
  }

  /**
   * 관리자가 단어장 수정
   *
   * @param deckId 단어장 정보
   * @param request 수정할 단어장 단어 목록 정보
   */
  @Transactional
  public void updateAdminDeck(UUID deckId, AdminDeckUpdateRequestDto request) {
    deckAdminEditor.update(deckId, request);
  }

  /**
   * 사용자가 구독한 단어장 조회 시도 시 동기화
   *
   * @param userId 사용자 정보
   * @param subscriptionId 구독한 단어장 정보
   * @return 동기화 여부
   */
  @Transactional
  public boolean syncMyDeck(UUID userId, UUID subscriptionId) {
    return deckSubscriptionManager.sync(userId, subscriptionId);
  }

  /**
   * 관리자 단어장 목록을 조회
   *
   * @param loginUser 관리자 정보
   * @return 관리자 단어장 목록
   */
  @Transactional(readOnly = true)
  public DeckSearchListResponseDto searchAdminDecks(LoginUserDto loginUser) {
    return deckReader.searchAdminDecks(loginUser);
  }

  @Transactional(readOnly = true)
  public WordSearchListResponseDto getWords(UUID deckId) {
    return deckReader.getWords(deckId);
  }
}
