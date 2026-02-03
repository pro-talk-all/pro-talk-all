package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import com.ssafy.ipv6.backend.domain.vocab.repository.WordRepository;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.web.client.RestTemplate;

import java.util.List;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class WordImportServiceTest {

    @Mock
    private WordRepository wordRepository;

    @Mock
    private EntityManager entityManager;

    @Mock
    private RestTemplate restTemplate;

    @InjectMocks
    private WordImportService wordImportService;

    @BeforeEach
    void setUp() {
        ReflectionTestUtils.setField(wordImportService, "apiKey", "test-api-key");
    }

    @Test
    @DisplayName("정상적인 XML 응답을 받아 단어를 저장해야 한다")
    void importWords_Success() {
        // Given
        String validXml = "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>" +
                "<channel>" +
                "<item>" +
                "<word_info>" +
                "<word>나무</word>" +
                "<sense_info>" +
                "<definition>Definition of tree</definition>" +
                "<example_info><example>Tree example</example></example_info>" +
                "</sense_info>" +
                "</word_info>" +
                "</item>" +
                "<item>" +
                "<word_info>" +
                "<word>꽃</word>" +
                "<sense_info>" +
                "<definition>Definition of flower</definition>" +
                "</sense_info>" +
                "</word_info>" +
                "</item>" +
                "</channel>";

        // 첫 번째 호출은 데이터 반환, 두 번째 호출은 빈 데이터(종료 조건)
        String emptyXml = "<?xml version=\"1.0\" encoding=\"UTF-8\" ?><channel></channel>";

        when(restTemplate.getForObject(anyString(), eq(String.class)))
                .thenReturn(validXml)
                .thenReturn(emptyXml);

        // When
        wordImportService.importWords();

        // Then
        // 2 items in buffer, should be saved at the end (or batch).
        // Since batch size is 5000, it will be saved at the end block.
        verify(wordRepository, times(1)).saveAll(anyList());
        verify(entityManager, times(1)).flush();
        verify(entityManager, times(1)).clear();
    }

    @Test
    @DisplayName("API가 에러 XML을 반환하면 중단해야 한다")
    void importWords_ApiError() {
        // Given
        String errorXml = "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>" +
                "<error>" +
                "<error_code>020</error_code>" +
                "<message>Unregistered key</message>" +
                "</error>";

        when(restTemplate.getForObject(anyString(), eq(String.class))).thenReturn(errorXml);

        // When
        wordImportService.importWords();

        // Then
        verify(wordRepository, never()).saveAll(anyList());
    }

    @Test
    @DisplayName("XML 파싱 오류가 발생해도 로그를 남기고 다음 처리를 시도해야 한다 (여기서는 loop break)")
    void importWords_ParsingError() {
        // Given
        String malformedXml = "<invalid><xml";
        when(restTemplate.getForObject(anyString(), eq(String.class))).thenReturn(malformedXml);

        // When
        wordImportService.importWords();

        // Then
        // Should catch exception and loop continues or breaks depending on logic.
        // Current logic catches Exception and does `currentStart += API_FETCH_SIZE`.
        // So it continues. But since we Mock multiple calls or loop, we need to ensure it stops eventually.
        // We provided only one response mock, so it might loop infinitely if we don't handle `hasMore`.
        // Wait, if exception is caught, `hasMore` is NOT set to false. It continues loop.
        // To prevent infinite loop in test, we should mock limit check or throw exception that breaks loop?
        // Ah, in test `when(...).thenReturn(malformedXml).thenReturn(emptyXml)` won't work perfectly if loop logic is strict.
        // But let's assume it retries once then we can stop it or just check behavior for one iteration.
        // Actually, the service has safety break `if (currentStart > 50000)`.
        // Let's rely on standard behavior or mock safe "empty" response for second call.
        
        String emptyXml = "<?xml version=\"1.0\" encoding=\"UTF-8\" ?><channel></channel>";
        when(restTemplate.getForObject(anyString(), eq(String.class)))
                .thenReturn(malformedXml)
                .thenReturn(emptyXml);

        wordImportService.importWords();

        verify(wordRepository, never()).saveAll(anyList());
    }
}
