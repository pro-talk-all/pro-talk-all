package com.ssafy.ipv6.backend.domain.chat.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TurnConfigDto {
    private List<IceServer> iceServers;

    @Getter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class IceServer {
        private String urls;
        private String username;
        private String credential;
    }
}
