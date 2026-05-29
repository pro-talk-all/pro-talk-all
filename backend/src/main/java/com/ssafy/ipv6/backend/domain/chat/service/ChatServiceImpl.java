package com.ssafy.ipv6.backend.domain.chat.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.ipv6.backend.domain.chat.dto.ChatMessageDto;
import com.ssafy.ipv6.backend.domain.chat.entity.ChatMessageEntity;
import com.ssafy.ipv6.backend.domain.chat.repository.ChatMessageRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Slf4j
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ChatServiceImpl implements ChatService {

  private final ChatMessageRepository chatMessageRepository;
  private final RedisTemplate<String, Object> redisTemplate;
  private final ObjectMapper objectMapper;

  private static final String CACHE_KEY_PREFIX = "chat:room:";
  private static final int CACHE_SIZE = 100; // 최근 100개 메시지만 캐싱

  /**
   * 채팅 메시지를 비동기적으로 저장하고 Redis에 캐싱함. @Async: 이 메소드는 별도의 스레드에서 실행되어 메시지 발행 속도에 영향을 주지
   * 않음. @Transactional: 이 메소드 내의 데이터베이스 작업은 하나의 트랜잭션으로 처리됨.
   *
   * @param chatMessageDto 저장할 메시지 DTO
   */
  @Async
  @Transactional
  @Override
  public void saveMessage(ChatMessageDto chatMessageDto) {
    try {
      ChatMessageEntity chatMessageEntity = ChatMessageEntity.from(chatMessageDto);
      chatMessageRepository.save(chatMessageEntity);
      cacheRecentMessage(chatMessageDto);

      log.debug("Chat message saved and cached for room: {}", chatMessageDto.getRoomId());
    } catch (JsonProcessingException | RuntimeException e) {
      log.error("Failed to save or cache chat message", e);
    }
  }

  @Override
  public List<ChatMessageDto> getChatHistory(String roomId) {
    return chatMessageRepository.findAllByRoomIdOrderByCreatedAtAsc(roomId).stream()
        .map(this::toChatMessageDto)
        .toList();
  }

  @Override
  public List<ChatMessageDto> getChatRoomList() {
    return chatMessageRepository.findAllLatestMessages().stream()
        .map(this::toChatMessageDto)
        .toList();
  }

  private ChatMessageDto toChatMessageDto(ChatMessageEntity entity) {
    ChatMessageDto dto = new ChatMessageDto();
    dto.setRoomId(entity.getRoomId());
    dto.setSender(entity.getSender());
    dto.setMessage(entity.getMessage());
    dto.setType(entity.getType());
    return dto;
  }

  private void cacheRecentMessage(ChatMessageDto chatMessageDto) throws JsonProcessingException {
    String cacheKey = CACHE_KEY_PREFIX + chatMessageDto.getRoomId();
    String messageJson = objectMapper.writeValueAsString(chatMessageDto);

    redisTemplate.opsForList().leftPush(cacheKey, messageJson);
    redisTemplate.opsForList().trim(cacheKey, 0, CACHE_SIZE - 1);
  }
}
