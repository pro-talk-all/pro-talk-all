package com.ssafy.ipv6.backend.domain.mail.service;

import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.util.Random;
import java.util.concurrent.TimeUnit;

@Slf4j
@Service
@RequiredArgsConstructor
public class MailServiceImpl implements MailService {

    private static final String MAIL_CODE_PREFIX = "mail:code:";
    private static final String MAIL_VERIFIED_PREFIX = "mail:verified:";
    private static final long CODE_EXPIRATION_MINUTES = 5;
    private static final long VERIFIED_EXPIRATION_MINUTES = 30;

    private final RedisTemplate<String, String> redisTemplate;
    private final JavaMailSender mailSender;

    @Value("${mail.mock-enabled:true}")
    private boolean mockEnabled;

    @Value("${spring.mail.username}")
    private String senderEmail;

    @Override
    public void sendVerificationCode(String email) {
        String code = generateVerificationCode();

        // Redis에 인증코드 저장
        String key = MAIL_CODE_PREFIX + email;
        redisTemplate.opsForValue().set(key, code, CODE_EXPIRATION_MINUTES, TimeUnit.MINUTES);

        // 인증 상태 초기화 (재발송 시)
        redisTemplate.delete(MAIL_VERIFIED_PREFIX + email);

        if (mockEnabled) {
            // 개발 환경: 콘솔에 인증코드 출력
            log.debug("========================================");
            log.debug("[MOCK] 이메일 인증코드 발송");
            log.debug("받는 사람: {}", email);
            log.debug("인증코드: {}", code);
            log.debug("========================================");
        } else {
            // 운영 환경: 실제 이메일 발송
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(senderEmail);
            message.setTo(email);
            message.setSubject("[Protalkol] 이메일 인증번호");
            message.setText("인증번호는 [" + code + "] 입니다.\n5분 내에 입력해주세요.");

            mailSender.send(message);
        }
    }

    @Override
    public void verifyCode(String email, String code) {
        String key = MAIL_CODE_PREFIX + email;
        String storedCode = redisTemplate.opsForValue().get(key);

        if (storedCode == null) {
            throw new CustomException(ErrorCode.VERIFICATION_CODE_EXPIRED);
        }

        if (!storedCode.equals(code)) {
            throw new CustomException(ErrorCode.INVALID_VERIFICATION_CODE);
        }

        // 인증 성공 시 인증 완료 상태 저장
        redisTemplate.opsForValue().set(
                MAIL_VERIFIED_PREFIX + email,
                "true",
                VERIFIED_EXPIRATION_MINUTES,
                TimeUnit.MINUTES
        );
        // 사용된 인증코드 삭제
        redisTemplate.delete(key);
    }

    @Override
    public boolean isVerified(String email) {
        String key = MAIL_VERIFIED_PREFIX + email;
        return "true".equals(redisTemplate.opsForValue().get(key));
    }

    private String generateVerificationCode() {
        Random random = new Random();
        return String.format("%06d", random.nextInt(1000000));
    }
}
