package com.ssafy.ipv6.backend.domain.chat.service;

import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

/**
 * Redis의 특정 토픽(채널)으로 메시지를 발행(publish)하는 역할을 담당하는 클래스임.
 * 웹소켓 컨트롤러에서 받은 메시지를 이곳으로 보내면, Redis를 통해 다른 서버 인스턴스나
 * 해당 채널을 구독하는 모든 리스너에게 메시지가 전달됨.
 */
@Service
@RequiredArgsConstructor
public class RedisPublisher {
    private final RedisTemplate<String, Object> redisTemplate;

    /**
     * 지정된 채팅방(채널)으로 메시지를 발행함.
     * @param roomId 발행할 채널의 ID (채팅방 ID)
     * @param message 발행할 메시지 객체
     */
    public void publish(String roomId, Object message) {
        redisTemplate.convertAndSend("chat:room:" + roomId, message);
    }
}
