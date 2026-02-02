package com.ssafy.ipv6.backend.domain.chat.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.ipv6.backend.domain.chat.dto.ChatMessageDto;
import com.ssafy.ipv6.backend.domain.chat.entity.ChatMessageEntity;
import com.ssafy.ipv6.backend.domain.chat.repository.ChatMessageRepository;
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
     * 채팅 메시지를 비동기적으로 저장하고 Redis에 캐싱함.
     * 
     * @Async: 이 메소드는 별도의 스레드에서 실행되어 메시지 발행 속도에 영향을 주지 않음.
     * @Transactional: 이 메소드 내의 데이터베이스 작업은 하나의 트랜잭션으로 처리됨.
     * @param chatMessageDto 저장할 메시지 DTO
     */
    @Async
    @Transactional
    @Override
    public void saveMessage(ChatMessageDto chatMessageDto) {
        try {
            // 1. DTO를 Entity로 변환하여 MySQL에 저장 (영구 저장)
            ChatMessageEntity chatMessageEntity = ChatMessageEntity.from(chatMessageDto);
            chatMessageRepository.save(chatMessageEntity);

            // 2. Redis에 최근 메시지 캐싱
            String cacheKey = CACHE_KEY_PREFIX + chatMessageDto.getRoomId();
            // ChatMessageDto 객체를 Redis에 저장할 수 있는 JSON 형식의 문자열로 변환
            String messageJson = objectMapper.writeValueAsString(chatMessageDto);

            // Redis List 자료구조의 맨 앞에 메시지를 추가함.
            // 가장 최근에 발생한 메시지가 항상 리스트의 맨 앞에 오게하기 위함.
            redisTemplate.opsForList().leftPush(cacheKey, messageJson);

            // 캐시 크기를 100으로 제한함. (오래된 메시지부터 자동 삭제)
            // trim을 사용해 오래된 메세지는 자연스럽게 삭제됨
            redisTemplate.opsForList().trim(cacheKey, 0, CACHE_SIZE - 1);

            log.debug("Message saved and cached for room: {}", chatMessageDto.getRoomId());
        } catch (Exception e) {
            log.error("Failed to save or cache chat message", e);
        }
    }

    @Override
    public java.util.List<ChatMessageDto> getChatHistory(String roomId) {
        return chatMessageRepository.findAllByRoomIdOrderByCreatedAtAsc(roomId).stream()
                .map(entity -> {
                    ChatMessageDto dto = new ChatMessageDto();
                    dto.setRoomId(entity.getRoomId());
                    dto.setSender(entity.getSender());
                    dto.setMessage(entity.getMessage());
                    dto.setType(entity.getType());
                    return dto;
                })
                .collect(java.util.stream.Collectors.toList());
    }

    @Override
    public java.util.List<ChatMessageDto> getChatRoomList() {
        return chatMessageRepository.findAllLatestMessages().stream()
                .map(entity -> {
                    ChatMessageDto dto = new ChatMessageDto();
                    dto.setRoomId(entity.getRoomId());
                    dto.setSender(entity.getSender());
                    dto.setMessage(entity.getMessage());
                    dto.setType(entity.getType());
                    return dto;
                })
                .collect(java.util.stream.Collectors.toList());
    }
}
