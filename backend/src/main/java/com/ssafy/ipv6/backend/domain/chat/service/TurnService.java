package com.ssafy.ipv6.backend.domain.chat.service;

import com.ssafy.ipv6.backend.domain.chat.dto.TurnConfigDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;
import java.util.Collections;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class TurnService {

    @Value("${turn.secret}")
    private String turnSecret;

    @Value("${turn.url:turn:protalkall.site:3478}")
    private String turnUrl;

    @Value("${turn.ttl:86400}") // 24 hours
    private long paramsTtl;

    public TurnConfigDto getTurnConfig(String userId) {
        long timestamp = (System.currentTimeMillis() / 1000) + paramsTtl;
        String username = timestamp + ":" + userId;
        String password = generateHmacSha1(username, turnSecret);

        List<TurnConfigDto.IceServer> iceServers = Collections.singletonList(
                TurnConfigDto.IceServer.builder()
                        .urls(turnUrl)
                        .username(username)
                        .credential(password)
                        .build());

        return TurnConfigDto.builder()
                .iceServers(iceServers)
                .build();
    }

    private String generateHmacSha1(String data, String key) {
        try {
            SecretKeySpec signingKey = new SecretKeySpec(key.getBytes(StandardCharsets.UTF_8), "HmacSHA1");
            Mac mac = Mac.getInstance("HmacSHA1");
            mac.init(signingKey);
            byte[] rawHmac = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(rawHmac);
        } catch (NoSuchAlgorithmException | InvalidKeyException e) {
            log.error("Failed to generate HMAC-SHA1 signature", e);
            throw new RuntimeException("Failed to generate TURN credentials", e);
        }
    }
}
