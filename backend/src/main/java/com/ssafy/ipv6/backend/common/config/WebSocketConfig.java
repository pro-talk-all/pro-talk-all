package com.ssafy.ipv6.backend.common.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

/**
 * WebSocket 및 STOMP 프로토콜 관련 설정을 담당하는 클래스
 *
 * @EnableWebSocketMessageBroker: STOMP를 사용하는 WebSocket 메시지 브로커 기능을 활성화함.
 */
@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    /**
     * 메시지 브로커의 동작을 설정함.
     *
     * @param registry 메시지 브로커 설정을 위한 레지스트리
     */
    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        // "/sub"으로 시작하는 경로를 구독하는 클라이언트에게 메시지를 전달하는 간단한 인메모리 브로커를 활성화함.
        // 예를 들어, 클라이언트는 "/sub/chat/room/{roomId}"를 구독하여 메시지를 수신할 수 있음.
        registry.enableSimpleBroker("/sub");

        // "/pub"으로 시작하는 메시지는 @MessageMapping 어노테이션이 붙은 메소드로 라우팅되도록 설정함.
        // 클라이언트가 메시지를 보낼 때 사용하는 목적지(destination)의 접두사임.
        registry.setApplicationDestinationPrefixes("/pub");
    }

    /**
     * STOMP 프로토콜을 사용하기 위한 WebSocket 엔드포인트를 등록함.
     * 클라이언트가 서버에 WebSocket 연결을 맺을 때 이 엔드포인트를 사용함.
     *
     * @param registry STOMP 엔드포인트 등록을 위한 레지스트리
     */
    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // "/ws-stomp" 엔드포인트를 등록하고, 모든 도메인에서의 연결을 허용함.
        // .withSockJS()는 WebSocket을 지원하지 않는 브라우저를 위해 SockJS 폴백 옵션을 활성화함.
        registry.addEndpoint("/api/ws-stomp") // Nginx에서 /api로 들어오는 요청을 처리하기 위해 경로 변경
                .setAllowedOriginPatterns("*")
                .withSockJS()
                .setClientLibraryUrl("https://cdnjs.cloudflare.com/ajax/libs/sockjs-client/1.6.1/sockjs.min.js");
    }
}
