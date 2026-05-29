package com.ssafy.ipv6.backend.domain.chat.controller;

import com.ssafy.ipv6.backend.common.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.dto.ResponseDto;
import com.ssafy.ipv6.backend.domain.chat.dto.TurnConfigDto;
import com.ssafy.ipv6.backend.domain.chat.service.TurnService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/turn")
@RequiredArgsConstructor
public class TurnController {

  private final TurnService turnService;

  @GetMapping("/config")
  public ResponseEntity<ResponseDto<TurnConfigDto>> getTurnConfig(
      @LoginUser LoginUserDto loginUser) {
    TurnConfigDto config = turnService.getTurnConfig(String.valueOf(loginUser.getUserId()));
    return ResponseDto.success(HttpStatus.OK, config);
  }
}
