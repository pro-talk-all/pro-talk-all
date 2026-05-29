package com.ssafy.ipv6.backend.domain.chat.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.ipv6.backend.domain.chat.dto.ChatMessageDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.MessagingException;
import org.springframework.messaging.simp.SimpMessageSendingOperations;
import org.springframework.stereotype.Service;

/**
 * Redis의 특정 토픽(채널)을 구독(subscribe)하고, 해당 채널로 메시지가 들어왔을 때 지정된 동작을 수행하는 클래스임. (수신자, Receiver)
 * RedisConfig에서 이 클래스의 sendMessage 메소드를 리스너로 등록함.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class RedisSubscriber {
  private final ObjectMapper objectMapper;
  private final SimpMessageSendingOperations messagingTemplate;

  /**
   * Redis에서 메시지가 발행(publish)되면, 대기하고 있던 리스너(listener)가 이 메소드를 호출함. 이 메소드는 수신된 메시지를 처리하여 최종 목적지(웹소켓
   * 구독자)에게 전달하는 역할을 함.
   *
   * @param publishMessage Redis 채널로부터 수신된 직렬화된 메시지
   */
  public void sendMessage(String publishMessage) {
    try {
      ChatMessageDto message = objectMapper.readValue(publishMessage, ChatMessageDto.class);
      messagingTemplate.convertAndSend("/sub/chat/room/" + message.getRoomId(), message);
    } catch (JsonProcessingException | MessagingException e) {
      log.warn("Failed to process Redis chat message", e);
    }
  }
}
