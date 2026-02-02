package com.ssafy.ipv6.backend.domain.chat.service;

import com.ssafy.ipv6.backend.domain.chat.dto.ChatMessageDto;

public interface ChatService {

    /**
     * 채팅 메시지를 저장하고 캐시함.
     * 
     * @param chatMessageDto 저장할 채팅 메시지 DTO
     */
    void saveMessage(ChatMessageDto chatMessageDto);

    java.util.List<ChatMessageDto> getChatHistory(String roomId);

    java.util.List<ChatMessageDto> getChatRoomList();
}
