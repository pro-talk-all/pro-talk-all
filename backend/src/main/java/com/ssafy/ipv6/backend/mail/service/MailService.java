package com.ssafy.ipv6.backend.mail.service;

public interface MailService {

    void sendVerificationCode(String email);

    void verifyCode(String email, String code);

    boolean isVerified(String email);
}
