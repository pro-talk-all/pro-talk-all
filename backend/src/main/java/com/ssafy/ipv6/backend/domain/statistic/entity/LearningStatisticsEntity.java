package com.ssafy.ipv6.backend.domain.statistic.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "learning_statistics")
@Getter
@NoArgsConstructor
public class LearningStatisticsEntity {

  @Id
  @Column(columnDefinition = "BINARY(16)")
  private UUID userId;

  @Column private Integer scoreComprehension = 0;

  @Column private Integer scoreAccuracy = 0;

  @Column private Integer scoreEtiquette = 0;

  @Column private Integer scoreExpression = 0;

  @Column private Integer scoreClarity = 0;

  @Column private Integer totalVocabCount = 0;

  @Column private Integer totalSimulCount = 0;

  @Builder
  private LearningStatisticsEntity(
      UUID userId,
      Integer scoreComprehension,
      Integer scoreAccuracy,
      Integer scoreEtiquette,
      Integer scoreExpression,
      Integer scoreClarity,
      Integer totalVocabCount,
      Integer totalSimulCount) {
    this.userId = userId;
    this.scoreComprehension = defaultZero(scoreComprehension);
    this.scoreAccuracy = defaultZero(scoreAccuracy);
    this.scoreEtiquette = defaultZero(scoreEtiquette);
    this.scoreExpression = defaultZero(scoreExpression);
    this.scoreClarity = defaultZero(scoreClarity);
    this.totalVocabCount = defaultZero(totalVocabCount);
    this.totalSimulCount = defaultZero(totalSimulCount);
  }

  public void updateScores(int comp, int acc, int eti, int exp, int clar) {
    this.scoreComprehension = calculateAvg(this.scoreComprehension, comp);
    this.scoreAccuracy = calculateAvg(this.scoreAccuracy, acc);
    this.scoreEtiquette = calculateAvg(this.scoreEtiquette, eti);
    this.scoreExpression = calculateAvg(this.scoreExpression, exp);
    this.scoreClarity = calculateAvg(this.scoreClarity, clar);
  }

  public void incrementSimulCount() {
    if (this.totalSimulCount == null) {
      this.totalSimulCount = 0;
    }
    this.totalSimulCount++;
  }

  public void incrementVocabCount() {
    if (this.totalVocabCount == null) {
      this.totalVocabCount = 0;
    }
    this.totalVocabCount++;
  }

  private int calculateAvg(Integer current, int newVal) {
    int currentVal = (current == null) ? 0 : current;
    int count = (this.totalSimulCount == null) ? 0 : this.totalSimulCount;
    return (int) Math.round(((double) currentVal * count + newVal) / (count + 1));
  }

  private int defaultZero(Integer value) {
    return value == null ? 0 : value;
  }
}
