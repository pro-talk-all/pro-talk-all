package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.user.entity.UserEntity;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import com.ssafy.ipv6.backend.domain.user.repository.UserRepository;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.DeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.request.MyDeckCreateRequestDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckCreateResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchListResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.dto.response.DeckSearchResponseDto;
import com.ssafy.ipv6.backend.domain.vocab.entity.*;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import com.ssafy.ipv6.backend.domain.vocab.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
@RequiredArgsConstructor
public class DeckServiceImpl implements DeckService {

    private final DeckRepository deckRepository;
    private final WordRepository wordRepository;
    private final DeckWordMapRepository deckWordMapRepository;
    private final UserDeckSubscriptionRepository userDeckSubscriptionRepository;
    private final UserRepository userRepository;
    private final UserWordCardRepository userWordCardRepository;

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
        List<DeckSearchResponseDto> decks = deckRepository.findSubscribedDecks(userId);
        return DeckSearchListResponseDto.from(decks);
    }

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
}
