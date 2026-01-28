package com.ssafy.ipv6.backend.vocab.entity;

import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.user.entity.UserEntity;
import com.ssafy.ipv6.backend.vocab.entity.enums.DeckType;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@EntityListeners(AuditingEntityListener.class)
@Getter
@Table(name = "decks")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class DeckEntity {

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
    private Short deckVersion;

    //필수 학습 개수
    private Integer deckReqStudyCount;

    //소유 사용자
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_user_id")
    private UserEntity ownerUser;

    //소유 회사
    @ManyToOne(fetch =  FetchType.LAZY)
    @JoinColumn(name = "owner_company_id")
    private CompanyEntity ownerCompany;

    /* Auditing */
    @CreatedDate
    @Column(updatable = false, nullable = false)
    private LocalDateTime createdAt;

    @CreatedBy
    @Column(nullable = false, updatable = false, columnDefinition = "BINARY(16)")
    private UUID createdBy;

    @LastModifiedDate
    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @LastModifiedBy
    @Column(columnDefinition = "BINARY(16)")
    private UUID updatedBy;

    /* 덱 생성 시 기본값 설정 */
    @PrePersist
    protected void initDefaults() {
        if (deckVersion == null) {
            deckVersion = 0;
        }
    }

    @Builder
    public DeckEntity(String deckTitle, DeckType deckType, Integer deckReqStudyCount, UserEntity ownerUser, CompanyEntity ownerCompany) {
        this.deckTitle = deckTitle;
        this.deckType = deckType;
        this.deckReqStudyCount = deckReqStudyCount;
        this.ownerUser = ownerUser;
        this.ownerCompany = ownerCompany;
    }

}
