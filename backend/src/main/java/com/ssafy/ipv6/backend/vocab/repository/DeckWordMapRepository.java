package com.ssafy.ipv6.backend.vocab.repository;

import com.ssafy.ipv6.backend.vocab.entity.DeckWordMapEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface DeckWordMapRepository extends JpaRepository<DeckWordMapEntity, UUID> {
}
