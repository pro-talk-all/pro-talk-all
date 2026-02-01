package com.ssafy.ipv6.backend.domain.chat.dto;

import lombok.Getter;
import lombok.Setter;

/**
 * 웹소켓을 통해 주고받는 채팅 메시지를 표현하는 데이터 전송 객체(DTO)임.
 */
@Getter
@Setter
public class ChatMessageDto {
    /**
     * 메시지의 종류를 나타냄. (입장, 대화, 퇴장)
     */
    public enum MessageType {
        ENTER, TALK, LEAVE
    }

    private MessageType type;   // 메시지 타입
    private String roomId;      // 메시지를 주고받는 채팅방의 ID
    private String sender;      // 메시지를 보낸 사람의 닉네임 또는 ID
    private String message;     // 메시지 본문
}
