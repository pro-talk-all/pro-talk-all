package com.ssafy.ipv6.backend.domain.vocab.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

@Getter
@NoArgsConstructor
public class WordImportDto {

    @JsonProperty("word")
    private String word;

    @JsonProperty("sense")
    private Sense sense;

    @Getter
    @NoArgsConstructor
    public static class Sense {
        @JsonProperty("definition")
        private String definition;

        @JsonProperty("example_sentence")
        private String exampleSentence; // This might need adjustment based on actual XML/JSON structure
    }
    
    // Note: The actual structure of KRDict API response is complex.
    // Assuming for now we map it manually or via a wrapper DTO if the API returns a list wrapper.
    // For this task, we will implementation the wrapper in the Service or a separate Response class.
    
    public WordEntity toEntity() {
        return new WordEntity(
            this.word, 
            this.sense != null ? this.sense.definition : "", 
            this.sense != null ? this.sense.exampleSentence : ""
        );
    }
}
