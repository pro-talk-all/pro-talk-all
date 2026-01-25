package com.ssafy.ipv6.backend.dto;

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
public class ResponseDto {

    private String code;
    private String message;
    private <T> data;

    public ResponseDto(String code, String message, T data) {
        this.code = code;
        this.message = message;
        this.data = data;
    }

    public static ResponseEntity<ResponseDto> success(HttpStatus status) {
        ResponseDto body = new ResponseDto();
        return ResponseEntity.status(status).body(body);
    }

    public static ResponseEntity<ResponseDto> success(HttpStatus status, <T> data) {
        ResponseDto response = new ResponseDto();
        response.setData(data);
        return ResponseEntity.status(status).body(response);
    }

}
