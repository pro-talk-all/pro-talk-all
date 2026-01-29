package com.ssafy.ipv6.backend.common.dto;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ResponseDto<T> {

    private String code;
    private String message;
    private T data;

    // HTTP/1.1 2XX
    // 성공/실패 여부만 중요한 성공 메세지(커스텀 메세지, 데이터 없음)
    public static ResponseEntity<ResponseDto<Void>> success(HttpStatus status) {
        ResponseDto<Void> body = ResponseDto.<Void>builder()
                .code("SUCCESS")
                .message("요청이 성공적으로 처리되었습니다.")
                .build();
        return ResponseEntity.status(status).body(body);
    }

    // 성공 했을 때 데이터를 보내는 성공 메세지(커스텀 메세지 없음)
    public static <T> ResponseEntity<ResponseDto<T>> success(HttpStatus status, T data) {
        ResponseDto<T> body = ResponseDto.<T>builder()
                .code("SUCCESS")
                .message("요청이 성공적으로 처리되었습니다.")
                .data(data)
                .build();
        return ResponseEntity.status(status).body(body);
    }

    // 성공 했을 때 커스텀메세지/데이터를 보내는 성공 메세지
    public static <T> ResponseEntity<ResponseDto<T>> success(HttpStatus status, String message, T data) {
        ResponseDto<T> body = ResponseDto.<T>builder()
                .code("SUCCESS")
                .message(message)
                .data(data)
                .build();
        return ResponseEntity.status(status).body(body);
    }

    // HTTP/1.1 4XX, 5XX - Error Responses
    public static ResponseEntity<ResponseDto<Void>> error(ErrorCode errorCode) {
        ResponseDto<Void> body = ResponseDto.<Void>builder()
                .code(errorCode.getCode())
                .message(errorCode.getMessage())
                .build();
        return ResponseEntity.status(errorCode.getHttpStatus()).body(body);
    }

    public static <T> ResponseEntity<ResponseDto<T>> error(ErrorCode errorCode, T data) {
        ResponseDto<T> body = ResponseDto.<T>builder()
                .code(errorCode.getCode())
                .message(errorCode.getMessage())
                .data(data)
                .build();
        return ResponseEntity.status(errorCode.getHttpStatus()).body(body);
    }

    // 커스텀 에러 메서드
    public static ResponseEntity<ResponseDto<Void>> error(ErrorCode errorCode, String customMessage) {
        ResponseDto<Void> body = ResponseDto.<Void>builder()
                .code(errorCode.getCode())
                .message(customMessage)
                .build();
        return ResponseEntity.status(errorCode.getHttpStatus()).body(body);
    }

    // 400 Bad Request
    // 입력값 형식 오류
    public static ResponseEntity<ResponseDto<Void>> invalidInput() {
        return error(ErrorCode.INVALID_INPUT);
    }

    // 날짜 범위 오류
    public static ResponseEntity<ResponseDto<Void>> invalidDateRange() {
        return error(ErrorCode.INVALID_DATE_RANGE);
    }

    // 필수 필드 누락
    public static ResponseEntity<ResponseDto<Void>> missingRequiredField() {
        return error(ErrorCode.MISSING_REQUIRED_FIELD);
    }

    // 401 Unauthorized
    // 이메일 또는 비밀번호 불일치
    public static ResponseEntity<ResponseDto<Void>> invalidCredentials() {
        return error(ErrorCode.INVALID_CREDENTIALS);
    }

    // 유효하지않은 JWT 토큰
    public static ResponseEntity<ResponseDto<Void>> invalidToken() {
        return error(ErrorCode.INVALID_TOKEN);
    }

    // 만료된 JWT 토큰
    public static ResponseEntity<ResponseDto<Void>> tokenExpired() {
        return error(ErrorCode.TOKEN_EXPIRED);
    }

    // 인증되지 않은 이메일
    public static ResponseEntity<ResponseDto<Void>> invalidEmail() { return error(ErrorCode.INVALID_EMAIL); }

    // 403 Forbidden
    // 권한 없음
    public static ResponseEntity<ResponseDto<Void>> forbiddenAccess() {
        return error(ErrorCode.FORBIDDEN_ACCESS);
    }

    // 승인되지 않은 계정
    public static ResponseEntity<ResponseDto<Void>> accountNotApproved() {
        return error(ErrorCode.ACCOUNT_NOT_APPROVED);
    }

    // 404 Not Found
    // 사용자를 찾을 수 없음
    public static ResponseEntity<ResponseDto<Void>> userNotFound() {
        return error(ErrorCode.USER_NOT_FOUND);
    }

    // 회사를 찾을 수 없음
    public static ResponseEntity<ResponseDto<Void>> companyNotFound() {
        return error(ErrorCode.COMPANY_NOT_FOUND);
    }

    // 단어장을 찾을 수 없음
    public static ResponseEntity<ResponseDto<Void>> deckNotFound() {
        return error(ErrorCode.DECK_NOT_FOUND);
    }

    // 단어를 찾을 수 없음
    public static ResponseEntity<ResponseDto<Void>> wordNotFound() {
        return error(ErrorCode.WORD_NOT_FOUND);
    }

    // 시나리오를 찾을 수 없음
    public static ResponseEntity<ResponseDto<Void>> scenarioNotFound() {
        return error(ErrorCode.SCENARIO_NOT_FOUND);
    }

    // OJT 진행상황을 찾을 수 없음
    public static ResponseEntity<ResponseDto<Void>> ojtProgressNotFound() {
        return error(ErrorCode.OJT_PROGRESS_NOT_FOUND);
    }

    public static  ResponseEntity<ResponseDto<Void>> rankNotFound() { return error(ErrorCode.RANK_NOT_FOUND); }

    // 409 Conflict
    // 이미 가입된 이메일
    public static ResponseEntity<ResponseDto<Void>> duplicateEmail() {
        return error(ErrorCode.DUPLICATE_EMAIL);
    }

    // 동일한 레벨의 직급이 이미 존재
    public static ResponseEntity<ResponseDto<Void>> duplicateRankLevel() {
        return error(ErrorCode.DUPLICATE_RANK_LEVEL);
    }

    // 단어장에 이미 존재하는 단어
    public static ResponseEntity<ResponseDto<Void>> duplicateWordInDeck() {
        return error(ErrorCode.DUPLICATE_WORD_IN_DECK);
    }

    // 이미 존재하는 기업 이름
    public static ResponseEntity<ResponseDto<Void>> duplicateCompanyName() {
        return error(ErrorCode.DUPLICATE_COMPANY_NAME);
    }

    // 이미 학습한 카드
    public static ResponseEntity<ResponseDto<Void>> cardAlreadyExists() {
        return error(ErrorCode.CARD_ALREADY_EXISTS);
    }

    // 평가가 진행중
    public static ResponseEntity<ResponseDto<Void>> evaluationInProgress() {
        return error(ErrorCode.EVALUATION_IN_PROGRESS);
    }

    // 이미 발급된 인증서
    public static ResponseEntity<ResponseDto<Void>> certificateAlreadyIssued() {
        return error(ErrorCode.CERTIFICATE_ALREADY_ISSUED);
    }

    // 500 Internal Server Error
    // 서버 내부 오류
    public static ResponseEntity<ResponseDto<Void>> internalServerError() {
        return error(ErrorCode.INTERNAL_SERVER_ERROR);
    }

    // 데이터베이스 오류
    public static ResponseEntity<ResponseDto<Void>> databaseError() {
        return error(ErrorCode.DATABASE_ERROR);
    }
}
