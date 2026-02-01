package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.entity.UserDeckSubscriptionEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.UserWordCardEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface UserWordCardRepository extends JpaRepository<UserWordCardEntity, UUID> {

    //PRIVATE 단어장 구독 취소로 인한 삭제
    void deleteAllByUserDeckSubscription(UserDeckSubscriptionEntity userDeckSubscription);
}
