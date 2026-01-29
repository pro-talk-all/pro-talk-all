package com.ssafy.ipv6.backend.domain.user.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.user.dto.request.UserUpdateRequestDto;
import com.ssafy.ipv6.backend.domain.user.dto.response.UserInfoResponseDto;

public interface UserService {

    void updateUser(String email, UserUpdateRequestDto request);

    UserInfoResponseDto getUser(String email);

    void verifyPassword(String password, LoginUserDto loginUser);
}
