package com.ssafy.ipv6.backend.common.config;

import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestTemplate;

@Configuration
public class RestTemplateConfig { // GMS API 호출 설정파일
    @Bean
    public RestTemplate restTemplate(RestTemplateBuilder builder) {
        // 응답 지연 시, 무한로딩 방지하는 코드
        return builder
            .requestFactory(() -> {
                SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();

                factory.setConnectTimeout(5000);  // 5초
                factory.setReadTimeout(60000);    // 60초
                return factory;
            })
            .build();
    }
}
