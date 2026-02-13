package com.ssafy.ipv6.backend.domain.vocab.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@EntityListeners(AuditingEntityListener.class)
@Getter
@Table(name = "decks")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class DeckEntity extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  @Column(columnDefinition = "BINARY(16)")
  private UUID deckId;

  @Column(length = 255)
  private String deckTitle;

  @NotNull
  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private DeckType deckType;

  private Integer deckVersion;

  private Integer deckReqStudyCount;

  private Integer wordsCount;

  @Column(name = "owner_user_id", columnDefinition = "BINARY(16)")
  private UUID ownerUserId;

  @Column(name = "owner_company_id", columnDefinition = "BINARY(16)")
  private UUID ownerCompanyId;

  @PrePersist
  protected void initDefaults() {
    if (deckVersion == null) {
      deckVersion = 0;
    }
  }

  @Builder
  private DeckEntity(
      String deckTitle,
      DeckType deckType,
      Integer deckReqStudyCount,
      Integer wordsCount,
      UUID ownerUserId,
      UUID ownerCompanyId) {
    this.deckTitle = deckTitle;
    this.deckType = deckType;
    this.deckReqStudyCount = deckReqStudyCount;
    this.wordsCount = wordsCount;
    this.ownerUserId = ownerUserId;
    this.ownerCompanyId = ownerCompanyId;
  }

  public void update(String deckTitle, Integer deckReqStudyCount) {
    this.deckTitle = deckTitle;
    this.deckReqStudyCount = deckReqStudyCount;
  }

  public void updateTitle(String deckTitle) {
    this.deckTitle = deckTitle;
  }

  public void updateWordsCount(int count) {
    this.wordsCount = count;
  }

  public void increaseVersion() {
    this.deckVersion++;
  }
}
