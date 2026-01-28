package com.ssafy.ipv6.backend.vocab.controller;

import com.ssafy.ipv6.backend.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.user.entity.UserEntity;
import com.ssafy.ipv6.backend.vocab.dto.request.DeckCreateRequestDto;
import com.ssafy.ipv6.backend.vocab.dto.response.DeckCreateResponseDto;
import com.ssafy.ipv6.backend.vocab.service.DeckService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/decks")
@RequiredArgsConstructor
public class DeckController {

    private final DeckService deckService;

    @PostMapping
    public DeckCreateResponseDto createDeck(
            @LoginUser LoginUserDto loginUser,
            @Valid @RequestBody DeckCreateRequestDto request
        ) {
        return deckService.createDeck(loginUser, request);
    }

}
