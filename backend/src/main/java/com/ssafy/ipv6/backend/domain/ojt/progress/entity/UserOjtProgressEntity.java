package com.ssafy.ipv6.backend.domain.ojt.progress.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.ColumnDefault;
import org.springframework.boot.context.properties.bind.DefaultValue;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.util.UUID;

@Entity
@EntityListeners(AuditingEntityListener.class)
@Table(name = "user_ojt_progress")
@Getter
@NoArgsConstructor
public class UserOjtProgressEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID progressId;

    @ColumnDefault("0")
    @Column(nullable = false)
    private Integer passDeckCount;

    @ColumnDefault("0")
    @Column(nullable = false)
    private Integer simulCount;

    @ColumnDefault("0")
    @Column(nullable = false)
    private Integer totalScore;

























}
