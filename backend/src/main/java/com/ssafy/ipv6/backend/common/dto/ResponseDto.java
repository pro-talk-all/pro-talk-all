package com.ssafy.ipv6.backend.common.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ResponseDto<T> {

  private static final String SUCCESS_CODE = "SUCCESS";
  private static final String DEFAULT_SUCCESS_MESSAGE = "요청이 성공적으로 처리되었습니다.";

  private String code;
  private String message;
  private T data;

  public static ResponseDto<Void> successBody(String message) {
    return body(SUCCESS_CODE, message, null);
  }

  public static <T> ResponseDto<T> successBody(String message, T data) {
    return body(SUCCESS_CODE, message, data);
  }

  // HTTP/1.1 2XX
  // 성공/실패 여부만 중요한 성공 메세지(커스텀 메세지, 데이터 없음)
  public static ResponseEntity<ResponseDto<Void>> success(HttpStatus status) {
    ResponseDto<Void> body = successBody(DEFAULT_SUCCESS_MESSAGE);
    return ResponseEntity.status(status).body(body);
  }

  // 성공/실패 여부만 중요한 성공 메세지(커스텀 메세지, 데이터 없음)
  public static ResponseEntity<ResponseDto<Void>> success(HttpStatus status, String message) {
    ResponseDto<Void> body = successBody(message);
    return ResponseEntity.status(status).body(body);
  }

  // 성공 했을 때 데이터를 보내는 성공 메세지(커스텀 메세지 없음)
  public static <T> ResponseEntity<ResponseDto<T>> success(HttpStatus status, T data) {
    ResponseDto<T> body = successBody(DEFAULT_SUCCESS_MESSAGE, data);
    return ResponseEntity.status(status).body(body);
  }

  // 성공 했을 때 커스텀메세지/데이터를 보내는 성공 메세지
  public static <T> ResponseEntity<ResponseDto<T>> success(
      HttpStatus status, String message, T data) {
    ResponseDto<T> body = successBody(message, data);
    return ResponseEntity.status(status).body(body);
  }

  // HTTP/1.1 4XX, 5XX - Error Responses
  public static ResponseEntity<ResponseDto<Void>> error(ErrorCode errorCode) {
    ResponseDto<Void> body = errorBody(errorCode, errorCode.getMessage(), null);
    return ResponseEntity.status(errorCode.getHttpStatus()).body(body);
  }

  public static <T> ResponseEntity<ResponseDto<T>> error(ErrorCode errorCode, T data) {
    ResponseDto<T> body = errorBody(errorCode, errorCode.getMessage(), data);
    return ResponseEntity.status(errorCode.getHttpStatus()).body(body);
  }

  private static <T> ResponseDto<T> errorBody(ErrorCode errorCode, String message, T data) {
    return body(errorCode.getCode(), message, data);
  }

  private static <T> ResponseDto<T> body(String code, String message, T data) {
    return ResponseDto.<T>builder().code(code).message(message).data(data).build();
  }

  // 400 Bad Request
  // 입력값 형식 오류
  public static ResponseEntity<ResponseDto<Void>> invalidInput() {
    return error(ErrorCode.INVALID_INPUT);
  }

  // 500 Internal Server Error
  // 서버 내부 오류
  public static ResponseEntity<ResponseDto<Void>> internalServerError() {
    return error(ErrorCode.INTERNAL_SERVER_ERROR);
  }
}
