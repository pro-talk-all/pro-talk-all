package com.ssafy.ipv6.backend.domain.vocab.service;

import com.ssafy.ipv6.backend.domain.vocab.entity.WordEntity;
import com.ssafy.ipv6.backend.domain.vocab.repository.WordRepository;
import jakarta.persistence.EntityManager;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import org.xml.sax.InputSource;

import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.parsers.ParserConfigurationException;
import java.io.StringReader;
import java.util.ArrayList;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class WordImportService {

    private final WordRepository wordRepository;
    private final EntityManager entityManager;
    private final RestTemplate restTemplate;

    @Value("${krdict.api.key}")
    private String apiKey;

    // Remove 'return_type=json' as KRDict default is XML and user specifically provided XML structure
    private static final String API_URL_TEMPLATE = "https://krdict.korean.go.kr/api/search?key=%s&q=%s&start=%d&num=%d&sort=dict&part=word&translated=n&trans_lang=1&advanced=y&method=include&target=1";
    private static final int API_FETCH_SIZE = 100; // API max limit (usually 10-100)
    private static final int DB_BATCH_SIZE = 5000; // Flush interval

    @Transactional
    public void importWords() {
        log.info("Starting Bulk Word Import...");
        long totalSaved = 0;
        int currentStart = 1;
        List<WordEntity> batchBuffer = new ArrayList<>();

        // Placeholder query as required by API q parameter
        String query = "가"; 

        boolean hasMore = true;

        try {
            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            DocumentBuilder builder = factory.newDocumentBuilder();

            while (hasMore) {
                try {
                    // 1. Fetch from API
                    String url = String.format(API_URL_TEMPLATE, apiKey, query, currentStart, API_FETCH_SIZE);
                    String xmlResponse = restTemplate.getForObject(url, String.class);
                    
                    if (xmlResponse == null || xmlResponse.isEmpty()) {
                        log.warn("Empty response from API");
                        break;
                    }

                    // 2. Parse XML
                    Document doc = builder.parse(new InputSource(new StringReader(xmlResponse)));
                    doc.getDocumentElement().normalize();
                    
                    // Check for Error Response
                    NodeList errorNodes = doc.getElementsByTagName("error");
                    if (errorNodes.getLength() > 0) {
                        Element error = (Element) errorNodes.item(0);
                        String msg = getTagValue("message", error);
                        String code = getTagValue("error_code", error);
                        log.error("API Error Code: {}, Message: {}", code, msg);
                        break;
                    }

                    NodeList items = doc.getElementsByTagName("item");
                    if (items.getLength() == 0) {
                        hasMore = false;
                        log.info("No more items found. Import finished.");
                        break;
                    }

                    // 3. Extract and Map
                    for (int i = 0; i < items.getLength(); i++) {
                        Element item = (Element) items.item(i);
                        
                        // Extract 'word' from <word_info><word>
                        Element wordInfo = (Element) item.getElementsByTagName("word_info").item(0);
                        if (wordInfo == null) continue;

                        String word = getTagValue("word", wordInfo);
                        
                        // Extract definition from <sense_info><definition>
                        String definition = "";
                        String example = "";
                        
                        NodeList senseNodes = wordInfo.getElementsByTagName("sense_info");
                        if (senseNodes.getLength() > 0) {
                            Element sense = (Element) senseNodes.item(0);
                            definition = getTagValue("definition", sense);
                            
                            // Try to find example in current sense
                            // Note: XML structure provided might have example_info nested or adjacent
                            // Assuming nested in sense_info based on common structure
                            NodeList exampleNodes = sense.getElementsByTagName("example_info");
                            if (exampleNodes.getLength() > 0) {
                                Element exInfo = (Element) exampleNodes.item(0);
                                example = getTagValue("example", exInfo);
                            }
                        }

                        if (word != null && !word.isEmpty()) {
                            WordEntity entity = new WordEntity(word, definition, example);
                            batchBuffer.add(entity);
                        }
                    }

                    currentStart += API_FETCH_SIZE;
                    
                    // 4. Persistence (Batch Flush)
                    if (batchBuffer.size() >= DB_BATCH_SIZE) {
                        saveBatch(batchBuffer);
                        totalSaved += batchBuffer.size();
                        batchBuffer.clear();
                        log.info("Processed {} records...", totalSaved);
                    }
                    
                    // Safety break
                    if (currentStart > 50000) { 
                        log.warn("Safety limit reached. Stopping import.");
                        break;
                    }

                } catch (Exception e) {
                    log.error("Error during import at offset " + currentStart, e);
                    currentStart += API_FETCH_SIZE; // Skip to next page
                }
            }
            
            // Save remaining
            if (!batchBuffer.isEmpty()) {
                saveBatch(batchBuffer);
                totalSaved += batchBuffer.size();
            }

            log.info("Import completed. Total saved: {}", totalSaved);

        } catch (ParserConfigurationException e) {
            log.error("XML Parser Configuration Error", e);
            throw new RuntimeException(e);
        }
    }
    
    private String getTagValue(String tag, Element element) {
        NodeList nodeList = element.getElementsByTagName(tag);
        if (nodeList.getLength() > 0) {
            Node node = nodeList.item(0);
            return node.getTextContent();
        }
        return "";
    }
    
    private void saveBatch(List<WordEntity> entities) {
        wordRepository.saveAll(entities);
        entityManager.flush();
        entityManager.clear();
    }
}
