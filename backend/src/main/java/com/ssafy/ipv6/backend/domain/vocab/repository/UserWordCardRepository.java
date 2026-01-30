package com.ssafy.ipv6.backend.domain.vocab.repository;

import com.ssafy.ipv6.backend.domain.vocab.entity.UserWordCardEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface UserWordCardRepository extends JpaRepository<UserWordCardEntity, UUID> {

}
