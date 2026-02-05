package com.ssafy.ipv6.backend.common.dto;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {

    // 400 Bad Request
    INVALID_INPUT(HttpStatus.BAD_REQUEST, "INVALID_INPUT", "입력값 형식 오류 또는 필수 값 누락"),
    INVALID_DATE_RANGE(HttpStatus.BAD_REQUEST, "INVALID_DATE_RANGE", "날짜 범위 오류"),
    MISSING_REQUIRED_FIELD(HttpStatus.BAD_REQUEST, "MISSING_REQUIRED_FIELD", "필수 필드 누락"),
    INVALID_VERIFICATION_CODE(HttpStatus.BAD_REQUEST, "INVALID_VERIFICATION_CODE", "인증번호가 일치하지 않습니다."),
    VERIFICATION_CODE_EXPIRED(HttpStatus.BAD_REQUEST, "VERIFICATION_CODE_EXPIRED", "인증번호가 만료되었습니다."),
    AI_BAD_REQUEST(HttpStatus.BAD_REQUEST, "AI_BAD_REQUEST", "AI 요청 형식이 잘못되었거나 프롬프트가 비어있습니다."),

    // 401 Unauthorized
    INVALID_CREDENTIALS(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS", "이메일 또는 비밀번호 불일치"),
    INVALID_TOKEN(HttpStatus.UNAUTHORIZED, "INVALID_TOKEN", "유효하지 않은 JWT 토큰"),
    TOKEN_EXPIRED(HttpStatus.UNAUTHORIZED, "TOKEN_EXPIRED", "만료된 JWT 토큰"),
    INVALID_EMAIL(HttpStatus.UNAUTHORIZED, "INVALID_EMAIL", "인증되지 않은 이메일"),
    UNAUTHORIZED_USER(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED_USER", "인증 정보가 없거나 유효하지 않습니다."),
    PASSWORD_AUTH_REQUIRED(HttpStatus.UNAUTHORIZED, "PASSWORD_AUTH_REQUIRED", "비밀번호 인증이 필요합니다"),
    AI_UNAUTHORIZED(HttpStatus.UNAUTHORIZED, "AI_UNAUTHORIZED", "AI 서비스 인증 키가 유효하지 않습니다."),

    // 403 Forbidden
    FORBIDDEN_ACCESS(HttpStatus.FORBIDDEN, "FORBIDDEN_ACCESS", "권한 없음 (본인 또는 관리자가 아님)"),
    ACCOUNT_NOT_APPROVED(HttpStatus.FORBIDDEN, "ACCOUNT_NOT_APPROVED", "승인되지 않은 계정"),
    AI_FORBIDDEN(HttpStatus.FORBIDDEN, "AI_FORBIDDEN", "AI 서비스 접근 권한이 없거나 호출 할도를 초과했습니다."),
    DECK_EDIT_FORBIDDEN(HttpStatus.FORBIDDEN, "DECK_EDIT_FORBIDDEN", "기업 단어장은 수정할 수 없습니다."),

    // 404 Not Found
    USER_NOT_FOUND(HttpStatus.NOT_FOUND, "USER_NOT_FOUND", "사용자를 찾을 수 없음"),
    COMPANY_NOT_FOUND(HttpStatus.NOT_FOUND, "COMPANY_NOT_FOUND", "회사를 찾을 수 없음"),
    DECK_NOT_FOUND(HttpStatus.NOT_FOUND, "DECK_NOT_FOUND", "단어장을 찾을 수 없음"),
    WORD_NOT_FOUND(HttpStatus.NOT_FOUND, "WORD_NOT_FOUND", "단어를 찾을 수 없음"),
    SCENARIO_NOT_FOUND(HttpStatus.NOT_FOUND, "SCENARIO_NOT_FOUND", "시나리오를 찾을 수 없음"),
    REQUIREMENT_NOT_FOUND(HttpStatus.NOT_FOUND, "REQUIREMENT_NOT_FOUND", "시나리오 필수조건을 찾을 수 없음"),
    COMPANY_POLICY_NOT_FOUND(HttpStatus.NOT_FOUND, "COMPANY_POLICY_NOT_FOUND", "해당 버전의 기업 OJT 정책을 찾을 수 없음"),
    OJT_POLICY_NOT_FOUND(HttpStatus.NOT_FOUND, "OJT_POLICY_NOT_FOUND", "OJT 정책을 찾을 수 없음"),
    OJT_PROGRESS_NOT_FOUND(HttpStatus.NOT_FOUND, "OJT_PROGRESS_NOT_FOUND", "OJT 진행 상황을 찾을 수 없음"),
    RANK_NOT_FOUND(HttpStatus.NOT_FOUND, "RANK_NOT_FOUND", "기업 직급 정보를 찾을 수 없음"),
    HISTORY_NOT_FOUND(HttpStatus.NOT_FOUND, "HISTORY_NOT_FOUND", "해당 시뮬레이션 수행 기록을 찾을 수 없음"),
    AI_NOT_FOUND(HttpStatus.NOT_FOUND, "AI_NOT_FOUND", "요청하신 AI 모델이나 엔드포인트를 찾을 수 없습니다."),
    ATTEMPT_NOT_FOUND(HttpStatus.NOT_FOUND, "ATTEMPT_NOT_FOUND", "시도 기록을 찾을 수 없음"),
    CERTIFICATION_NOT_FOUND(HttpStatus.NOT_FOUND, "CERTIFICATION_NOT_FOUND", "해당 사용자의 OJT 인증서를 찾을 수 없습니다."),
    STATISTICS_NOT_FOUND(HttpStatus.NOT_FOUND, "STATISTICS_NOT_FOUND", "해당 사용자의 학습 통계를 찾을 수 없음."),
    SUBSCRIPTION_NOT_FOUND(HttpStatus.NOT_FOUND, "SUBSCRIPTION_NOT_FOUND", "해당 사용자가 구독한 단어장을 찾을 수 없습니다."),

    // 409 Conflict
    USER_NOT_IN_COMPANY(HttpStatus.CONFLICT, "USER_NOT_IN_COMPANY", "해당 기업 소속 직원이 아닙니다"),
    USER_ALREADY_APPROVED(HttpStatus.CONFLICT, "USER_ALREADY_APPROVED", "이미 승인된 직원입니다"),
    DUPLICATE_EMAIL(HttpStatus.CONFLICT, "DUPLICATE_EMAIL", "이미 가입된 이메일"),
    DUPLICATE_RANK_LEVEL(HttpStatus.CONFLICT, "DUPLICATE_RANK_LEVEL", "동일한 레벨의 직급이 이미 존재"),
    DUPLICATE_RANK_NAME(HttpStatus.CONFLICT, "DUPLICATE_RANK_NAME", "동일한 이름의 직급이 이미 존재"),
    DUPLICATE_WORD_IN_DECK(HttpStatus.CONFLICT, "DUPLICATE_WORD_IN_DECK", "단어장에 이미 존재하는 단어"),
    DUPLICATE_COMPANY_NAME(HttpStatus.CONFLICT, "DUPLICATE_COMPANY_NAME", "이미 존재하는 기업 이름"),
    DUPLICATE_OJT_POLICY_VERSION(HttpStatus.CONFLICT, "DUPLICATE_OJT_POLICY_VERSION", "이미 존재하는 정책 버전"),
    CARD_ALREADY_EXISTS(HttpStatus.CONFLICT, "CARD_ALREADY_EXISTS", "이미 학습 카드가 존재하는 단어"),
    EVALUATION_IN_PROGRESS(HttpStatus.CONFLICT, "EVALUATION_IN_PROGRESS", "평가가 진행 중"),
    CERTIFICATE_ALREADY_ISSUED(HttpStatus.CONFLICT, "CERTIFICATE_ALREADY_ISSUED", "이미 인증서가 발급됨"),
    DUPLICATE_SUBSCRIBE(HttpStatus.CONFLICT, "DUPLICATE_SUBSCRIBE", "이미 구독한 단어장입니다."),

    // 500 Internal Server Error
    INTERNAL_SERVER_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "INTERNAL_SERVER_ERROR", "서버 내부 오류"),
    DATABASE_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "DATABASE_ERROR", "데이터베이스 오류"),
    AI_INTERNAL_SERVER_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "AI_INTERNAL_SERVER_ERROR", "AI 서버 내부 오류가 발생했습니다."),
    AI_EMPTY_RESPONSE(HttpStatus.INTERNAL_SERVER_ERROR, "AI_EMPTY_RESPONSE", "AI로부터 응답 값을 받지 못했습니다."),

    // 504 Gateway Timeout
    AI_TIMEOUT_ERROR(HttpStatus.GATEWAY_TIMEOUT, "AI_TIMEOUT_ERROR", "AI 서버 응답 시간이 초과되었습니다.");

    private final HttpStatus httpStatus;
    private final String code;
    private final String message;
}
