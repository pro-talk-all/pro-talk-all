package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.AdminDeckUpdateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckUpdateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.MyDeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.*;
import com.ssafy.ipv6.backend.domain.vocab.entity.*;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.CardStatus;
import com.ssafy.ipv6.backend.domain.vocab.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class DeckServiceImpl implements DeckService {

    private final DeckRepository deckRepository;
    private final WordRepository wordRepository;
    private final DeckWordMapRepository deckWordMapRepository;
    private final UserDeckSubscriptionRepository userDeckSubscriptionRepository;
    private final UserRepository userRepository;
    private final UserWordCardRepository userWordCardRepository;
    private final VocabTestAttemptRepository vocabTestAttemptRepository;
    private final VocabTestUserAnswerRepository vocabTestUserAnswerRepository;

    /**
     * 단어장 생성
     * @param loginUser 사용자 정보
     * @param request 단어장 생성 요청 정보
     * @return 생성된 단어장 정보
     */
    @Transactional
    public DeckCreateResponseDto createDeck(LoginUserDto loginUser, DeckCreateRequestDto request) {
        DeckType deckType;
        UUID ownerUserId = null;
        UUID ownerCompanyId = null;
        UserRole userRole = loginUser.getRole();
        Integer deckReqStudyCount = request.getDeckReqStudyCount();

        if (userRole == UserRole.SERVICEADMIN) { //서비스 관리자일 경우
            deckType = DeckType.OFFICIAL;
            deckReqStudyCount = null;

        } else if (userRole == UserRole.COMPANYADMIN) { //기업 관리자일 경우
            deckType = DeckType.SHARED;

            if (request.getDeckReqStudyCount() == null) { //필수 학습 개수 누락 시
                throw new CustomException(ErrorCode.INVALID_INPUT);
            }

            ownerCompanyId = loginUser.getCompanyId();
            if (ownerCompanyId == null) { //기업 정보가 없을 경우
                throw new CustomException(ErrorCode.COMPANY_NOT_FOUND);
            }

        } else if(userRole == UserRole.USER){ //개인 사용자일 경우
            deckType = DeckType.PRIVATE;
            ownerUserId = loginUser.getUserId();
            deckReqStudyCount = null;

        } else {
            throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
        }

        //wordId 검증
        List<Long> wordIds = request.getWordIds();

        if(wordIds == null || wordIds.isEmpty()) { //비어있는지
            throw new CustomException(ErrorCode.INVALID_INPUT);
        }

        if(wordIds.size() > 50) {
            throw  new CustomException(ErrorCode.INVALID_INPUT); //최대 개수 제한(50개)
        }

        if(wordIds.size() != new HashSet<>(wordIds).size()) {
            throw new CustomException(ErrorCode.INVALID_INPUT); //중복 ID 방지
        }

        List<WordEntity> words = wordRepository.findAllById(wordIds);
        if(words.size() != wordIds.size()) {
            throw new CustomException(ErrorCode.WORD_NOT_FOUND); //실제 존재 여부
        }

        //단어 총 개수 저장
        int wordsCount = words.size();

        //SHARED 단어장 필수 학습 개수 검증
        if(deckType == DeckType.SHARED) {
            Integer reqStudyCount = request.getDeckReqStudyCount();

            if(reqStudyCount == null) {
                throw new CustomException(ErrorCode.INVALID_INPUT);
            }

            //단어 개수 초과 금지
            if(reqStudyCount > wordsCount) {
                throw new CustomException(ErrorCode.INVALID_INPUT);
            }
        }

        //단어장 생성 및 저장
        DeckEntity deck = DeckEntity.builder()
            .deckTitle(request.getDeckTitle())
            .deckType(deckType)
            .deckReqStudyCount(deckReqStudyCount)
            .wordsCount(wordsCount)
            .ownerUserId(ownerUserId)
            .ownerCompanyId(ownerCompanyId)
            .build();

        DeckEntity savedDeck = deckRepository.save(deck);

        //단어와 단어장 연결
        List<DeckWordMapEntity> deckWordMaps = new ArrayList<>();

        for(Long wordId : request.getWordIds()) {
            WordEntity word = wordRepository.getReferenceById(wordId);

            deckWordMaps.add(DeckWordMapEntity.builder()
                .deck(savedDeck)
                .word(word)
                .build()
            );
        }

        deckWordMapRepository.saveAll(deckWordMaps);

        //응답 DTO 반환
        return new DeckCreateResponseDto(
            savedDeck.getDeckId(),
            savedDeck.getDeckTitle(),
            savedDeck.getDeckType().name(),
            deckWordMaps.size()
        );
    }

    /**
     * 사용자가 접근 가능한 단어장 리스트 조회
     * @param loginUser  사용자 정보
     * @return 접근 가능한 단어장 리스트
     */
    @Transactional(readOnly = true)
    public DeckSearchListResponseDto searchAccessibleDecks(LoginUserDto loginUser) {
        List<DeckSearchResponseDto> decks;

        //일반 사용자
        if(loginUser.getCompanyId() == null) {
            decks = deckRepository.findAccessibleDecksForGeneralUser(
                loginUser.getUserId()
            );

        } else {
            //기업 사용자
            decks = deckRepository.findAccessibleDecksForCompanyUser(
                loginUser.getUserId(),
                loginUser.getCompanyId()
            );
        }

        return DeckSearchListResponseDto.from(decks);
    }

    /**
     * 단어장 구독
     * @param userId 사용자 정보
     * @param request 구독할 단어장 UUID를 담은 request
     * @return 구독한 단어장 UUID
     */
    @Transactional
    public UUID subscribeDeck(UUID userId, MyDeckCreateRequestDto request) {

        UUID deckId = request.getDeckId();

        //단어장 존재 확인
        DeckEntity deck = deckRepository.findById(deckId)
            .orElseThrow(() -> new CustomException(ErrorCode.DECK_NOT_FOUND));

        //PRIVATE 단어장인지 확인
        if(deck.getDeckType() == DeckType.PRIVATE) {
            if(deck.getOwnerUserId() == null || !deck.getOwnerUserId().equals(userId)) {
                throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
            }
        }

        //이미 구독 중인지 확인
        Optional<UserDeckSubscriptionEntity> optional =
            userDeckSubscriptionRepository.findByUser_UserIdAndDeck_DeckId(userId, deckId);

        //이미 존재하는 경우
        if(optional.isPresent()) {
            UserDeckSubscriptionEntity subscription = optional.get();

            if(subscription.isActive()) {
                throw new CustomException(ErrorCode.DUPLICATE_SUBSCRIBE);
            }

            //재구독일 경우
            subscription.activate();
            return subscription.getSubscriptionId();
        }

        //신규 구독 관계 형성
        UserEntity user = userRepository.getReferenceById(userId);
        UserDeckSubscriptionEntity subscription = userDeckSubscriptionRepository.save(
            UserDeckSubscriptionEntity.create(user, deck)
        );

        //덱에 포함된 단어 조회
        List<DeckWordMapEntity> deckWordMaps = deckWordMapRepository.findAllByDeck_DeckId(deckId);

        //사용자 단어 카드 생성
        List<UserWordCardEntity> userWordCards = deckWordMaps.stream()
            .map(m -> UserWordCardEntity.create(
                subscription,
                m.getWord(),
                false //단어장에서 온 단어라는 표시
            ))
            .toList();

        userWordCardRepository.saveAll(userWordCards);

        return subscription.getSubscriptionId();
    }

    /**
     * 구독한 단어장 목록 조회
     * @param userId 사용자 정보
     * @return 구독한 단어장 목록
     */
    @Transactional(readOnly = true)
    public DeckSearchListResponseDto searchSubscribedDecks(UUID userId) {

        List<DeckSearchResponseDto> decks =
            deckRepository.findSubscribedDecks(userId)
                .stream()
                .map(p -> new DeckSearchResponseDto(
                    p.getSubscriptionId(),
                    p.getDeckId(),
                    p.getDeckTitle(),
                    p.getDeckType(),
                    p.getOwnerName(),
                    p.getDeckReqStudyCount(),
                    p.getCorrectCount() == null ? 0 : p.getCorrectCount().intValue(),
                    p.getTotalWordCount(),
                    p.getMyWordCount(),
                    null,
                    p.getCreateDate(),
                    p.getMyDeckVersion(),
                    p.getHasUpdate()
                ))
                .toList();

        return DeckSearchListResponseDto.from(decks);
    }

    /**
     * 단어장 구독 취소
     * @param userId 사용자 정보
     * @param deckId 단어장 정보
     */
    @Transactional
    public void unsubscribeDeck(UUID userId, UUID deckId) {
        //단어장 존재 확인
        DeckEntity deck = deckRepository.findById(deckId)
            .orElseThrow(() -> new CustomException(ErrorCode.DECK_NOT_FOUND));

        //구독 관계 확인
        UserDeckSubscriptionEntity subscription =
            userDeckSubscriptionRepository.findByUser_UserIdAndDeck_DeckId(userId, deckId)
                .orElseThrow(() -> new CustomException(ErrorCode.SUBSCRIPTION_NOT_FOUND));

        //PRIVATE 단어장인 경우 -> Hard Delete
        if(deck.getDeckType() == DeckType.PRIVATE) {

            //소유자 검증
            if(!userId.equals(deck.getOwnerUserId())) {
                throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
            }

            //사용자 단어 카드 삭제
            userWordCardRepository.deleteAllByUserDeckSubscription(subscription);

            //구독 삭제
            userDeckSubscriptionRepository.delete(subscription);

            //단어맵 삭제
            deckWordMapRepository.deleteAllByDeck_DeckId(deckId);

            //단어장 삭제
            deckRepository.delete(deck);

            return;

        }

        //OFFICIAL / SHARED 단어장인 경우 -> Soft Delete
        subscription.deactivate();
    }

    /**
     * 단어장 수정 시 단어 목록 조회
     * @param subscriptionId 구독한 단어장 정보
     * @param userId 사용자 정보
     * @return 단어 목록들
     */
    @Transactional(readOnly = true)
    public DeckEditResponseDto getDeckEditInfo(UUID subscriptionId, UUID userId) {
        UserDeckSubscriptionEntity subscription =
            userDeckSubscriptionRepository.findBySubscriptionIdAndUser_UserIdAndIsActiveTrue(subscriptionId, userId)
                .orElseThrow(() -> new CustomException(ErrorCode.SUBSCRIPTION_NOT_FOUND));

        DeckEntity deck = subscription.getDeck();

        //기업 단어장 수정 금지
        if(deck.getDeckType() == DeckType.SHARED) {
            throw new CustomException(ErrorCode.DECK_EDIT_FORBIDDEN);
        }

        List<WordSearchResponseDto> inDeck = userWordCardRepository.findActiveWordsInDeck(subscriptionId);
        List<WordSearchResponseDto> notInDeck = userWordCardRepository.findWordsNotInDeck(subscriptionId);

        return DeckEditResponseDto.builder()
            .deckTitle(deck.getDeckTitle())
            .deckType(deck.getDeckType())
            .inDeck(inDeck)
            .notInDeck(notInDeck)
            .build();
    }

    /**
     * 구독한 단어장 수정 - 단어 목록 수정
     * @param userId 사용자 정보
     * @param subscriptionId 구독한 단어장 정보
     * @param request 수정할 단어 목록 정보
     */
    @Transactional
    public void updateDeckWords(
        UUID subscriptionId, UUID userId, DeckUpdateRequestDto request
    ) {
        //구독 검증
        UserDeckSubscriptionEntity subscription =
            userDeckSubscriptionRepository.findBySubscriptionIdAndUser_UserIdAndIsActiveTrue(
                subscriptionId, userId
            ).orElseThrow(() -> new CustomException(ErrorCode.SUBSCRIPTION_NOT_FOUND));

        DeckEntity deck = subscription.getDeck();

        //기업 단어장 수정 금지
        if(deck.getDeckType() == DeckType.SHARED) {
            throw new CustomException(ErrorCode.DECK_EDIT_FORBIDDEN);
        }

        //소유자 검증
        if(!userId.equals(deck.getOwnerUserId())) {
            throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
        }

        //PRIVATE 단어장 제목 수정
        if(deck.getDeckType() == DeckType.PRIVATE) {

            String newTitle = request.getDeckTitle();

            if(newTitle != null) {
                //공백 또는 빈 문자열 방지
                if(newTitle.trim().isEmpty()) {
                    throw new CustomException(ErrorCode.INVALID_INPUT);
                }

                //실제 변경일 때만 수정
                if(!deck.getDeckTitle().equals(newTitle)) {
                    deck.updateTitle(newTitle);
                }
            }
        }

        //요청 단어 검증
        List<Long> requestWordIds = request.getWordIds();
        if(requestWordIds == null || requestWordIds.isEmpty()) {
            throw new CustomException(ErrorCode.INVALID_INPUT);
        }

        //중복 방지
        Set<Long> requestedWordIds = new HashSet<>(requestWordIds);
        if(requestedWordIds.size() != requestWordIds.size()) {
            throw new CustomException(ErrorCode.INVALID_INPUT);
        }

        //현재 ACTIVE 단어 조회
        Set<Long> existingWordIds =
            userWordCardRepository.findActiveWordIdsBySubscription(subscriptionId);

        //diff 계산
        Set<Long> addWordIds = requestedWordIds.stream()
            .filter(id -> !existingWordIds.contains(id))
            .collect(Collectors.toSet());

        Set<Long> removeWordIds = existingWordIds.stream()
            .filter(id -> !requestedWordIds.contains(id))
            .collect(Collectors.toSet());

        //단어 추가 처리
        for (Long wordId : addWordIds) {
            WordEntity word = wordRepository.findById(wordId)
                .orElseThrow(() -> new CustomException(ErrorCode.WORD_NOT_FOUND));

            Optional<UserWordCardEntity> existing =
                userWordCardRepository
                    .findByUserDeckSubscription_SubscriptionIdAndWord_WordId(
                        subscriptionId, wordId
                    );

            if (existing.isPresent()) {
                //SUSPENDED → ACTIVE 복구
                existing.get().activate();
            } else {
                //신규 추가
                userWordCardRepository.save(
                    UserWordCardEntity.create(subscription, word, true)
                );
            }
        }

        //단어 제거 처리
        if (!removeWordIds.isEmpty()) {
            List<Long> removeWordIdList = new ArrayList<>(removeWordIds);
            if (deck.getDeckType() == DeckType.PRIVATE) {
                //PRIVATE → Hard Delete
                userWordCardRepository
                    .deleteAllByUserDeckSubscriptionAndWord_WordIdIn(
                        subscription, removeWordIdList
                    );
            } else {
                //OFFICIAL
                List<UserWordCardEntity> cards =
                    userWordCardRepository
                        .findAllByUserDeckSubscription_SubscriptionIdAndWord_WordIdIn(
                            subscriptionId, removeWordIdList
                        );

                for (UserWordCardEntity card : cards) {
                    if (card.isCustomAdded()) {
                        //사용자가 직접 추가한 단어 → Hard Delete
                        userWordCardRepository.delete(card);
                    } else {
                        //원래 단어장 단어 → Soft Delete
                        card.suspend();
                    }
                }
            }
        }
    }

    /**
     * 관리자 단어장 수정 시 단어 목록 조회
     * @param deckId 단어장 정보
     * @return 단어 목록을 포함한 단어장 정보
     */
    @Transactional(readOnly = true)
    public DeckEditResponseDto getAdminDeckEditInfo(UUID deckId) {

        //단어장 유무 확인
        DeckEntity deck = deckRepository.findById(deckId)
            .orElseThrow(() -> new CustomException(ErrorCode.DECK_NOT_FOUND));

        //해당 단어장에 포함된 단어 조회
        List<DeckWordMapEntity> deckWordMaps = deckWordMapRepository.findAllByDeck_DeckId(deckId);

        Set<Long> inDeckWordIds = deckWordMaps.stream()
            .map(map -> map.getWord().getWordId())
            .collect(Collectors.toSet());

        //전체 단어 조회
        List<WordEntity> allWords = wordRepository.findAll();

        List<WordSearchResponseDto> inDeck = new ArrayList<>();
        List<WordSearchResponseDto> notInDeck = new ArrayList<>();

        //inDeck / notInDeck 분리
        for(WordEntity word : allWords) {
            if(inDeckWordIds.contains(word.getWordId())) {
                inDeck.add(WordSearchResponseDto.fromEntity(word));
            } else {
                notInDeck.add(WordSearchResponseDto.fromEntity(word));
            }
        }

        return DeckEditResponseDto.builder()
            .deckTitle(deck.getDeckTitle())
            .deckReqStudyCount(deck.getDeckReqStudyCount())
            .inDeck(inDeck)
            .notInDeck(notInDeck)
            .build();
    }

    /**
     * 관리자가 단어장 수정
     * @param deckId 단어장 정보
     * @param request 수정할 단어장 단어 목록 정보
     */
    @Transactional
    public void updateAdminDeck(UUID deckId, AdminDeckUpdateRequestDto request) {
        //단어장 조회
        DeckEntity deck = deckRepository.findById(deckId)
            .orElseThrow(() -> new CustomException(ErrorCode.DECK_NOT_FOUND));

        //제목 공백 또는 빈 문자열 방지
        String title = request.getDeckTitle();
        if(title == null || title.trim().isEmpty()) {
            throw new CustomException(ErrorCode.INVALID_INPUT);
        }

        //OFFICIAL의 경우 필수단어개수가 있다면 에러
        if (deck.getDeckType() == DeckType.OFFICIAL &&
            request.getDeckReqStudyCount() != null) {
            throw new CustomException(ErrorCode.INVALID_INPUT);
        }

        /* 변경 여부 판단 */
        boolean isMetaChanged;

        if (deck.getDeckType() == DeckType.OFFICIAL) {
            //OFFICIAL은 title만
            isMetaChanged =
                !Objects.equals(deck.getDeckTitle(), request.getDeckTitle());
        } else {
            //SHARED/PRIVATE
            isMetaChanged =
                !Objects.equals(deck.getDeckTitle(), request.getDeckTitle()) ||
                    !Objects.equals(deck.getDeckReqStudyCount(), request.getDeckReqStudyCount());
        }

        //단어 ID 검증
        List<Long> requestWordIds = request.getWordIds();
        if (requestWordIds == null || requestWordIds.isEmpty()) {
            throw new CustomException(ErrorCode.INVALID_INPUT);
        }

        //중복 검사
        if (requestWordIds.size() != new HashSet<>(requestWordIds).size()) {
            throw new CustomException(ErrorCode.INVALID_INPUT);
        }

        //기존 단어 조회
        List<DeckWordMapEntity> deckWordMaps = deckWordMapRepository.findAllByDeck_DeckId(deckId);

        Set<Long> existingWordIds = deckWordMaps.stream()
            .map(m -> m.getWord().getWordId())
            .collect(Collectors.toSet());

        Set<Long> requestedWordIds = new HashSet<>(requestWordIds);

        //SHARED 단어장 필수 학습 개수 검증
        if (deck.getDeckType() == DeckType.SHARED) {
            Integer reqStudyCount = request.getDeckReqStudyCount();

            if (reqStudyCount == null) {
                throw new CustomException(ErrorCode.INVALID_INPUT);
            }

            // 필수 학습 개수는 단어 개수보다 클 수 없음
            if (reqStudyCount > requestedWordIds.size()) {
                throw new CustomException(ErrorCode.INVALID_INPUT);
            }
        }

        //diff 계산
        Set<Long> removeWordIds = existingWordIds.stream()
            .filter(id -> !requestedWordIds.contains(id))
            .collect(Collectors.toSet());

        Set<Long> addWordIds = requestedWordIds.stream()
            .filter(id -> !existingWordIds.contains(id))
            .collect(Collectors.toSet());

        boolean isWordChanged = !removeWordIds.isEmpty() || !addWordIds.isEmpty();

        /* 실제 변경 단계 */
        if (isMetaChanged) {
            if (deck.getDeckType() == DeckType.OFFICIAL) {
                deck.updateTitle(request.getDeckTitle());
            } else {
                deck.update(
                    request.getDeckTitle(),
                    request.getDeckReqStudyCount()
                );
            }
        }

        //삭제
        if (!removeWordIds.isEmpty()) {
            deckWordMapRepository.deleteAllByDeck_DeckIdAndWord_WordIdIn(
                deckId,
                removeWordIds
            );
        }

        //추가
        for (Long wordId : addWordIds) {
            WordEntity word = wordRepository.findById(wordId)
                .orElseThrow(() -> new CustomException(ErrorCode.WORD_NOT_FOUND));

            deckWordMapRepository.save(
                DeckWordMapEntity.builder()
                    .deck(deck)
                    .word(word)
                    .build()
            );
        }

        /* 버전/카운트 반영 */
        if (isMetaChanged || isWordChanged) {
            deck.updateWordsCount(requestedWordIds.size());
            deck.increaseVersion();
        }

        // --- NEW: 기업 단어장 변경 시 테스트 기록 초기화 ---
        // 변경된 단어 구성/수료 기준이 구독자에게 동기화되면,
        // 기존 테스트 기록(정답 수, 통과 여부)도 초기화되는 것이 UX 상 자연스럽습니다.
        if (deck.getDeckType() == DeckType.SHARED && (isMetaChanged || isWordChanged)) {
            List<TestAttemptEntity> attempts = vocabTestAttemptRepository.findByDeck_DeckId(deckId);
            if (!attempts.isEmpty()) {
                List<UUID> attemptIds = attempts.stream()
                    .map(TestAttemptEntity::getTestAttemptId)
                    .toList();
                vocabTestUserAnswerRepository.deleteByTestAttempt_TestAttemptIdIn(attemptIds);
                vocabTestAttemptRepository.deleteAll(attempts);
            }
        }
        // --- END NEW LOGIC ---
    }

    /**
     * 사용자가 구독한 단어장 조회 시도 시 동기화
     * @param userId 사용자 정보
     * @param subscriptionId 구독한 단어장 정보
     * @return 동기화 여부
     */
    @Transactional
    public boolean syncMyDeck(UUID userId, UUID subscriptionId) {
        UserDeckSubscriptionEntity subscription =
            userDeckSubscriptionRepository.findBySubscriptionIdAndUser_UserIdAndIsActiveTrue(subscriptionId, userId)
                .orElseThrow(() -> new CustomException(ErrorCode.SUBSCRIPTION_NOT_FOUND));

        DeckEntity deck = subscription.getDeck();

        //이미 최신이라면
        if(deck.getDeckVersion().equals(subscription.getTemplateVersion())) {
            return false;
        }

        //아니라면 동기화 진행
        //단어장 단어
        List<DeckWordMapEntity> deckWordMaps =
            deckWordMapRepository.findAllByDeck_DeckId(deck.getDeckId());

        Set<Long> templateWordIds = deckWordMaps.stream()
            .map(m -> m.getWord().getWordId())
            .collect(Collectors.toSet());

        //사용자 단어
        List<UserWordCardEntity> userCards =
            userWordCardRepository.findAllByUserDeckSubscription_SubscriptionIdAndStatus(
                subscriptionId,
                CardStatus.ACTIVE
            );

        Map<Long, UserWordCardEntity> userCardMap = userCards.stream()
            .collect(Collectors.toMap(
                card -> card.getWord().getWordId(),
                card -> card,
                (a, b) -> {
                    if (a.getCreatedAt() == null) return b;
                    if (b.getCreatedAt() == null) return a;
                    return a.getCreatedAt().isAfter(b.getCreatedAt()) ? a : b;
                }
            ));

        Set<Long> userWordIds = userCardMap.keySet();

        //diff
        Set<Long> addWordIds = templateWordIds.stream()
            .filter(id -> !userWordIds.contains(id))
            .collect(Collectors.toSet());

        Set<Long> removeWordIds = userWordIds.stream()
            .filter(id -> !templateWordIds.contains(id))
            .collect(Collectors.toSet());

        //추가
        for (Long wordId : addWordIds) {
            WordEntity word = wordRepository.findById(wordId)
                .orElseThrow(() -> new CustomException(ErrorCode.WORD_NOT_FOUND));

            userWordCardRepository.save(
                UserWordCardEntity.create(subscription, word, false)
            );
        }

        //제거 (Soft delete, 커스텀 제외)
        for (Long wordId : removeWordIds) {
            UserWordCardEntity card = userCardMap.get(wordId);
            if (!card.isCustomAdded()) {
                card.suspend();
            }
        }

        //동기화 완료 처리
        subscription.syncToVersion(deck.getDeckVersion());

        // --- NEW: 동기화 시 사용자 테스트 기록 초기화 ---
        // 단어장 구성이 변경되어 동기화된 경우, 기존 테스트 기록은 의미가 없으므로 초기화
        List<TestAttemptEntity> attempts = vocabTestAttemptRepository.findByDeck_DeckIdAndUser_UserId(deck.getDeckId(), userId);
        if (!attempts.isEmpty()) {
            List<UUID> attemptIds = attempts.stream()
                .map(TestAttemptEntity::getTestAttemptId)
                .toList();
            vocabTestUserAnswerRepository.deleteByTestAttempt_TestAttemptIdIn(attemptIds);
            vocabTestAttemptRepository.deleteAll(attempts);
        }
        // --- END NEW LOGIC ---

        return true;
    }

    /**
     * 관리자 단어장 목록을 조회
     * @param loginUser 관리자 정보
     * @return 관리자 단어장 목록
     */
    @Transactional(readOnly = true)
    public DeckSearchListResponseDto searchAdminDecks(LoginUserDto loginUser) {
        //서비스 관리자일 경우
        if(loginUser.getRole() == UserRole.SERVICEADMIN) {
            return DeckSearchListResponseDto.from(
                deckRepository.findOfficialDecksByServiceAdmin()
            );
        }

        //기업 관리자일 경우
        if(loginUser.getRole() == UserRole.COMPANYADMIN) {
            return DeckSearchListResponseDto.from(
                deckRepository.findSharedDecksByCompany(loginUser.getCompanyId())
            );
        }

        throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
    }

    /**
     * 학습 가능 단어장의 모든 단어 조회
     * @return 해당 단어장의 단어 리스트
     */
    @Transactional(readOnly = true)
    public WordSearchListResponseDto getWords(UUID deckId) {
        //단어장 존재 여부 검증
        deckRepository.findById(deckId)
            .orElseThrow(() -> new CustomException(ErrorCode.DECK_NOT_FOUND));

        //단어 조회
        List<WordSearchResponseDto> words = deckWordMapRepository.findAllByDeck_DeckId(deckId)
            .stream()
            .map(DeckWordMapEntity::getWord)
            .map(WordSearchResponseDto::fromEntity)
            .toList();

        return WordSearchListResponseDto.from(words);
    }
}
