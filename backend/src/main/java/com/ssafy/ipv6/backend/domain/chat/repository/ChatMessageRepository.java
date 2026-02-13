package com.ssafy.ipv6.backend.domain.chat.repository;

import com.ssafy.ipv6.backend.domain.chat.entity.ChatMessageEntity;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessageEntity, Long> {

  // 특정 채팅방의 메시지 전체 조회 (오래된 순)
  List<ChatMessageEntity> findAllByRoomIdOrderByCreatedAtAsc(String roomId);

  // 각 채팅방별로 가장 최근 메시지 1개씩 조회
  @Query(
      value =
          "SELECT m1.* FROM chat_message m1 "
              + "JOIN (SELECT room_id, MAX(id) as max_id FROM chat_message GROUP BY room_id) m2 "
              + "ON m1.room_id = m2.room_id AND m1.id = m2.max_id "
              + "ORDER BY m1.created_at DESC",
      nativeQuery = true)
  List<ChatMessageEntity> findAllLatestMessages();
}
