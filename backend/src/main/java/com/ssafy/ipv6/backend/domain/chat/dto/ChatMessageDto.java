package com.ssafy.ipv6.backend.domain.chat.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessageDto {
    public enum MessageType {
        ENTER,
        TALK,
        LEAVE,
        SCREEN_SHARE_REQUEST,
        SCREEN_SHARE_ACCEPT,
        SCREEN_SHARE_DECLINE,
        SCREEN_SHARE_END,
        OFFER,
        ANSWER,
        ICE
    }

    private MessageType type; // 메시지 타입
    private String roomId; // 메시지를 주고받는 채팅방의 ID
    private String sender; // 메시지를 보낸 사람의 닉네임 또는 ID
    private String message; // 메시지 본문

    // WebRTC fields
    private String sdp;
    private Object candidate;
}
