package com.ssafy.ipv6.backend.common.config;

import com.ssafy.ipv6.backend.domain.chat.service.RedisSubscriber;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.listener.PatternTopic;
import org.springframework.data.redis.listener.RedisMessageListenerContainer;
import org.springframework.data.redis.listener.adapter.MessageListenerAdapter;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;

/** Redis 관련 설정을 담당하는 클래스 */
@Configuration
public class RedisConfig {

  /**
   * Redis 메시지를 수신하고 처리하는 리스너들을 담는 컨테이너 이 컨테이너는 Redis 연결을 관리하고, 특정 토픽(채널)에 대한 메시지 리스닝을 설정함.
   *
   * @param connectionFactory Redis 서버와의 연결을 생성하는 팩토리
   * @param listenerAdapter 메시지가 도착했을 때 실제 처리를 담당할 리스너 어댑터
   * @return 설정이 완료된 Redis 메시지 리스너 컨테이너
   */
  @Bean
  @ConditionalOnProperty(
      prefix = "app.redis.listener",
      name = "enabled",
      havingValue = "true",
      matchIfMissing = true)
  public RedisMessageListenerContainer redisMessageListenerContainer(
      RedisConnectionFactory connectionFactory, MessageListenerAdapter listenerAdapter) {
    RedisMessageListenerContainer container = new RedisMessageListenerContainer();
    container.setConnectionFactory(connectionFactory);

    // "chat:room:*" 패턴의 모든 채널을 구독함.
    // Ex) "chat:room:1", "chat:room:dev" 등의 채널로 오는 메시지를 모두 수신함.
    container.addMessageListener(listenerAdapter, new PatternTopic("chat:room:*"));
    return container;
  }

  /**
   * Redis 메시지 리스너 어댑터 특정 채널로부터 메시지를 받으면, 지정된 객체의 메소드(여기서는 RedisSubscriber.sendMessage)를 호출하여 메시지를
   * 처리하도록 연결해주는 역할을 함.
   *
   * @param subscriber 메시지를 실제로 처리할 RedisSubscriber 빈
   * @return 설정이 완료된 메시지 리스너 어댑터
   */
  @Bean
  public MessageListenerAdapter listenerAdapter(RedisSubscriber subscriber) {
    // RedisSubscriber 클래스의 "sendMessage" 메소드를 호출하여 수신된 메시지를 처리하도록 설정함.
    return new MessageListenerAdapter(subscriber, "sendMessage");
  }

  /**
   * Redis 서버에 데이터를 쉽게 추가하고 조회할 수 있도록 도와주는 RedisTemplate 빈 여기서는 키와 해시키의 직렬화 방식을 문자열(String)로 설정하여
   * 가독성을 높임.
   *
   * @param connectionFactory Redis 서버와의 연결을 생성하는 팩토리
   * @return 설정이 완료된 RedisTemplate
   */
  @Bean
  public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory connectionFactory) {
    RedisTemplate<String, Object> redisTemplate = new RedisTemplate<>();
    redisTemplate.setConnectionFactory(connectionFactory);
    redisTemplate.setKeySerializer(new StringRedisSerializer());
    redisTemplate.setHashKeySerializer(new StringRedisSerializer());
    // Value Serializer를 Jackson2JsonRedisSerializer로 설정하면 객체를 JSON 형태로 저장할 수 있음.
    redisTemplate.setValueSerializer(new GenericJackson2JsonRedisSerializer());
    return redisTemplate;
  }
}
