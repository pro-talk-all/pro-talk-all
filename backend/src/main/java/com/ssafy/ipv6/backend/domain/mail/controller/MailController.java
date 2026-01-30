package com.ssafy.ipv6.backend.domain.mail.controller;

import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.mail.dto.MailSendRequestDto;
import com.ssafy.ipv6.backend.domain.mail.dto.MailVerificationRequestDto;
import com.ssafy.ipv6.backend.domain.mail.service.MailService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Mail", description = "이메일 인증 API")
@RestController
@RequestMapping("/api/v1/mail")
@RequiredArgsConstructor
public class MailController {

    private final MailService mailService;

    @Operation(summary = "인증번호 발송", description = "입력한 이메일로 인증번호를 발송합니다.")
    @PostMapping("/send")
    public ResponseEntity<ResponseDto<Void>> sendVerificationCode(
        @Valid @RequestBody MailSendRequestDto request
    ) {
        mailService.sendVerificationCode(request.getEmail());
        return ResponseDto.success(HttpStatus.OK);
    }

    @Operation(summary = "인증번호 확인", description = "발송된 인증번호를 검증합니다.")
    @PostMapping("/verify")
    public ResponseEntity<ResponseDto<Void>> verifyCode(
        @Valid @RequestBody MailVerificationRequestDto request
    ) {
        mailService.verifyCode(request.getEmail(), request.getVerificationCode());
        return ResponseDto.success(HttpStatus.OK);
    }
}
