package com.ssafy.ipv6.backend.domain.chat.service.controller;

import com.ssafy.ipv6.backend.domain.chat.dto.ChatMessageDto;
import com.ssafy.ipv6.backend.domain.chat.dto.SignalDto;
import com.ssafy.ipv6.backend.domain.chat.service.ChatService;
import com.ssafy.ipv6.backend.domain.chat.service.RedisPublisher;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.stereotype.Controller;

/**
 * WebSocket을 통해 들어오는 메시지를 처리하는 컨트롤러임.
 * 채팅 메시징 및 WebRTC 시그널링을 담당함.
 *
 * 클라이언트에서 메시지를 보낼 때의 prefix는 /pub 임.
 * (예: /pub/chat/message)
 */
@Controller
@RequiredArgsConstructor
public class ChatController {

    private final RedisPublisher redisPublisher;
    private final ChatService chatService;

    /**
     * 클라이언트에서 보낸 채팅 메시지를 수신하여 처리함.
     * 수신된 메시지는 영구 저장 및 캐싱을 위해 ChatService로 전달된 후,
     * 실시간 전송을 위해 Redis의 해당 채팅방 토픽으로 발행됨.
     *
     * @MessageMapping: WebSocket의 "/pub/chat/message" 경로로 들어오는 메시지를 이 메소드가 처리하도록 매핑함.
     * @param message 클라이언트로부터 받은 채팅 메시지 객체
     */
    @MessageMapping("/chat/message")
    public void message(ChatMessageDto message) {
        // 1. 받은 메시지를 비동기적으로 저장 및 캐싱 처리함.
        chatService.saveMessage(message);

        // 2. 실시간 통신을 위해 Redis 채널로 메시지를 발행함.
        // 이를 통해 다른 서버에 연결된 클라이언트에게도 메시지가 방송됨.
        redisPublisher.publish(message.getRoomId(), message);
    }

    /**
     * WebRTC 시그널링 메시지(Offer, Answer, ICE Candidate)를 수신하여 처리함.
     * 수신된 시그널링 데이터는 Redis를 통해 다른 참여자에게 전달됨.
     *
     * @MessageMapping: WebSocket의 "/pub/rtc/signal" 경로로 들어오는 메시지를 이 메소드가 처리하도록 매핑함.
     * @param signal 클라이언트로부터 받은 시그널링 데이터 객체
     */
    @MessageMapping("/rtc/signal")
    public void signal(SignalDto signal) {
        // 시그널링 데이터도 채팅 메시지와 동일하게 Redis를 통해 다른 클라이언트에게 전달함.
        redisPublisher.publish(signal.getRoomId(), signal);
    }
}
