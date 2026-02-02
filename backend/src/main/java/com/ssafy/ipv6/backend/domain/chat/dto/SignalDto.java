package com.ssafy.ipv6.backend.domain.chat.dto;

import lombok.Getter;
import lombok.Setter;

/**
 * WebRTC 시그널링 과정에서 사용되는 데이터(Offer, Answer, ICE Candidate 등)를 표현하는 데이터 전송 객체(DTO)임.
 */
@Getter
@Setter
public class SignalDto {
    private String roomId;      // 시그널링 메시지를 교환할 채팅방(세션)의 ID
    private String sender;      // 시그널을 보내는 사용자의 ID
    private String receiver;    // 시그널을 받는 사용자의 ID
    private String type;        // 시그널의 종류 (예: "offer", "answer", "ice")
    private Object data;        // 실제 시그널링 데이터 (SDP 정보 또는 ICE candidate 정보)
}
