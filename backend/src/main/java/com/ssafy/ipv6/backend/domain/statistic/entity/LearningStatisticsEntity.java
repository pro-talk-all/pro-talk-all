package com.ssafy.ipv6.backend.domain.statistic.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Entity
@Table(name = "learning_statistics")
@Getter
@NoArgsConstructor
public class LearningStatisticsEntity {

    @Id
    @Column(columnDefinition = "BINARY(16)")
    private UUID userId;

    @Column
    private Integer scoreComprehension = 0;

    @Column
    private Integer scoreAccuracy = 0;

    @Column
    private Integer scoreEtiquette = 0;

    @Column
    private Integer scoreExpression = 0;

    @Column
    private Integer scoreClarity = 0;

    @Column
    private Integer totalVocabCount = 0;

    @Column
    private Integer totalSimulCount = 0;

    @Builder
    private LearningStatisticsEntity(UUID userId, Integer scoreComprehension, Integer scoreAccuracy,
            Integer scoreEtiquette, Integer scoreExpression, Integer scoreClarity,
            Integer totalVocabCount, Integer totalSimulCount) {
        this.userId = userId;
        this.scoreComprehension = scoreComprehension;
        this.scoreAccuracy = scoreAccuracy;
        this.scoreEtiquette = scoreEtiquette;
        this.scoreExpression = scoreExpression;
        this.scoreClarity = scoreClarity;
        this.totalVocabCount = totalVocabCount;
        this.totalSimulCount = totalSimulCount;

    }

    public void updateScores(int comp, int acc, int eti, int exp, int clar) {
        this.scoreComprehension = calculateAvg(this.scoreComprehension != null ? this.scoreComprehension : 0, comp);
        this.scoreAccuracy = calculateAvg(this.scoreAccuracy != null ? this.scoreAccuracy : 0, acc);
        this.scoreEtiquette = calculateAvg(this.scoreEtiquette != null ? this.scoreEtiquette : 0, eti);
        this.scoreExpression = calculateAvg(this.scoreExpression != null ? this.scoreExpression : 0, exp);
        this.scoreClarity = calculateAvg(this.scoreClarity != null ? this.scoreClarity : 0, clar);

    }

    public void incrementSimulCount() {
        this.totalSimulCount++;
    }

    public void incrementVocabCount() {
        this.totalVocabCount++;
    }

    private int calculateAvg(int current, int newVal) {
        return (int) Math.round(((double) current * totalSimulCount + newVal) / (totalSimulCount + 1));
    }

}
