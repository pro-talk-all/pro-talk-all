package com.ssafy.ipv6.backend.domain.vocab.entity;

import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.vocab.entity.enums.DeckType;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.util.UUID;

@Entity
@EntityListeners(AuditingEntityListener.class)
@Getter
@Table(name = "decks")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class DeckEntity extends BaseEntity {

    //단어장 PK
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(columnDefinition = "BINARY(16)")
    private UUID deckId;

    //단어장 이름
    @Column(length = 255)
    private String deckTitle;

    //단어장 타입
    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private DeckType deckType; //OFFICIAL, SHARED, PRIVATE

    //단어장 버전
    private Integer deckVersion;

    //필수 학습 개수
    private Integer deckReqStudyCount;

    //총 단어 개수
    private Integer wordsCount;

    //소유 사용자
    @Column(name = "owner_user_id", columnDefinition = "BINARY(16)")
    private UUID ownerUserId;

    //소유 회사
    @Column(name = "owner_company_id", columnDefinition = "BINARY(16)")
    private UUID ownerCompanyId;

    /* 덱 생성 시 기본값 설정 */
    @PrePersist
    protected void initDefaults() {
        if (deckVersion == null) {
            deckVersion = 0;
        }
    }

    @Builder
    private DeckEntity(String deckTitle, DeckType deckType, Integer deckReqStudyCount, Integer wordsCount, UUID ownerUserId, UUID ownerCompanyId) {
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
