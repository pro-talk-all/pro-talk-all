package com.ssafy.ipv6.backend.domain.chat.entity;

import com.ssafy.ipv6.backend.domain.chat.dto.ChatMessageDto;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

/** 채팅 메시지를 MySQL에 영구 저장하기 위한 엔터티 클래스 */
@Entity
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@EntityListeners(AuditingEntityListener.class) // CreatedDate 자동 생성을 위해 추가
@Table(name = "chat_message")
public class ChatMessageEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id; // 메시지 ID

  @Column(nullable = false)
  private String roomId; // 채팅방 ID

  @Column(nullable = false)
  private String sender; // 보낸 사람

  @Column(nullable = false)
  @Enumerated(EnumType.STRING)
  private ChatMessageDto.MessageType type; // 메시지 타입

  @Column(columnDefinition = "TEXT")
  private String message; // 메시지 내용

  @CreatedDate
  @Column(updatable = false)
  private LocalDateTime createdAt; // 생성 시간

  @Builder
  private ChatMessageEntity(
      String roomId, String sender, String message, ChatMessageDto.MessageType type) {
    this.roomId = roomId;
    this.sender = sender;
    this.message = message;
    this.type = type;
  }

  public static ChatMessageEntity from(ChatMessageDto chatMessageDto) {
    return ChatMessageEntity.builder()
        .roomId(chatMessageDto.getRoomId())
        .sender(chatMessageDto.getSender())
        .message(chatMessageDto.getMessage())
        .type(chatMessageDto.getType())
        .build();
  }
}
