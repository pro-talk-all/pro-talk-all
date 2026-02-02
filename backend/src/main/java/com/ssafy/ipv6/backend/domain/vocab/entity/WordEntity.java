package com.ssafy.ipv6.backend.domain.vocab.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "words")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class WordEntity {

    //단어 PK
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long wordId;

    //단어명
    @Column(length = 50)
    private String wordTerm;

    //설명
    @Column(columnDefinition = "TEXT")
    private String wordDescription; //설명

    //예문
    @Column(columnDefinition = "TEXT")
    private String wordExampleSentence;

    public WordEntity(String wordTerm, String wordDescription, String wordExampleSentence){
        this.wordTerm = wordTerm;
        this.wordDescription = wordDescription;
        this.wordExampleSentence = wordExampleSentence;
    }
}
