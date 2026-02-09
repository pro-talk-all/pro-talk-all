package com.ssafy.ipv6.backend.domain.chat.controller;

import com.ssafy.ipv6.backend.domain.chat.dto.ChatMessageDto;
import com.ssafy.ipv6.backend.domain.chat.service.ChatService;
import com.ssafy.ipv6.backend.domain.chat.service.RedisPublisher;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.List;
import org.springframework.web.bind.annotation.RestController;

@RequiredArgsConstructor
@RestController
@RequestMapping("/chat")
public class ChatController {

    private final RedisPublisher redisPublisher;
    private final ChatService chatService;

    // WebSocket: /pub/chat/message
    @MessageMapping("/message")
    public void message(ChatMessageDto message) {
        // Debug Log: Trace all incoming WebSocket messages
        System.out.println("Received WS Message: Type=" + message.getType() + ", RoomId=" + message.getRoomId()
                + ", Sender=" + message.getSender());

        // 메시지 타입이 입장(ENTER)인 경우 시스템 메시지 설정
        if (ChatMessageDto.MessageType.ENTER.equals(message.getType())) {
            message.setMessage(message.getSender() + "님이 입장하셨습니다.");
        }

        // WebRTC 시그널링(OFFER, ANSWER, ICE)은 DB에 저장하지 않음
        // (채팅 기록에 남길 필요가 없는 기술적 메시지)
        if (!isSignalingMessage(message.getType())) {
            chatService.saveMessage(message);
        }

        // Redis Pub/Sub을 통해 모든 서버/클라이언트로 메시지 전파
        redisPublisher.publish(message.getRoomId(), message);
    }

    // WebRTC 시그널링 메시지 판별
    private boolean isSignalingMessage(ChatMessageDto.MessageType type) {
        return ChatMessageDto.MessageType.OFFER.equals(type) ||
                ChatMessageDto.MessageType.ANSWER.equals(type) ||
                ChatMessageDto.MessageType.ICE.equals(type);
    }

    // HTTP API: 채팅 기록 조회
    @GetMapping("/history/{roomId}")
    @ResponseBody
    public List<ChatMessageDto> getChatHistory(@PathVariable String roomId) {
        return chatService.getChatHistory(roomId);
    }

    // HTTP API: 채팅방 목록 조회
    @GetMapping("/rooms")
    @ResponseBody
    public List<ChatMessageDto> getChatRooms() {
        return chatService.getChatRoomList();
    }
}
