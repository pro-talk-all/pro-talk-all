package com.ssafy.ipv6.backend.domain.chat.service;

import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.chat.dto.TurnConfigDto;
import java.nio.charset.StandardCharsets;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;
import java.util.List;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TurnService {
  private static final String HMAC_SHA1_ALGORITHM = "HmacSHA1";
  private static final String TURN_USERNAME_SEPARATOR = ":";

  @Value("${turn.secret}")
  private String turnSecret;

  @Value("${turn.url:turn:protalkall.site:3478}")
  private String turnUrl;

  @Value("${turn.ttl:86400}") // 24 hours
  private long paramsTtl;

  public TurnConfigDto getTurnConfig(String userId) {
    long timestamp = (System.currentTimeMillis() / 1000) + paramsTtl;
    String username = timestamp + TURN_USERNAME_SEPARATOR + userId;
    String password = generateHmacSha1(username, turnSecret);

    List<TurnConfigDto.IceServer> iceServers =
        List.of(
            TurnConfigDto.IceServer.builder()
                .urls(turnUrl)
                .username(username)
                .credential(password)
                .build());

    return TurnConfigDto.builder().iceServers(iceServers).build();
  }

  private String generateHmacSha1(String data, String key) {
    try {
      SecretKeySpec signingKey =
          new SecretKeySpec(key.getBytes(StandardCharsets.UTF_8), HMAC_SHA1_ALGORITHM);
      Mac mac = Mac.getInstance(HMAC_SHA1_ALGORITHM);
      mac.init(signingKey);
      byte[] rawHmac = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
      return Base64.getEncoder().encodeToString(rawHmac);
    } catch (NoSuchAlgorithmException | InvalidKeyException e) {
      throw new CustomException(ErrorCode.INTERNAL_SERVER_ERROR, e);
    }
  }
}
