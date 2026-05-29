package com.ssafy.ipv6.backend.domain.chat.service;

import com.ssafy.ipv6.backend.domain.chat.dto.ChatMessageDto;
import java.util.List;

public interface ChatService {

  /**
   * 채팅 메시지를 저장하고 캐시함.
   *
   * @param chatMessageDto 저장할 채팅 메시지 DTO
   */
  void saveMessage(ChatMessageDto chatMessageDto);

  List<ChatMessageDto> getChatHistory(String roomId);

  List<ChatMessageDto> getChatRoomList();
}
