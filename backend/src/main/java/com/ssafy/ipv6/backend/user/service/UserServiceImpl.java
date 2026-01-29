package com.ssafy.ipv6.backend.user.service;

import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.dto.ErrorCode;
import com.ssafy.ipv6.backend.exception.CustomException;
import com.ssafy.ipv6.backend.rank.entity.RankEntity;
import com.ssafy.ipv6.backend.rank.respository.RankRepository;
import com.ssafy.ipv6.backend.user.dto.request.UserUpdateRequestDto;
import com.ssafy.ipv6.backend.user.dto.response.UserInfoResponseDto;
import com.ssafy.ipv6.backend.user.entity.UserEntity;
import com.ssafy.ipv6.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserServiceImpl implements UserService{

    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;
    private final RankRepository rankRepository;

    @Override
    @Transactional
    public void updateUser(String email, UserUpdateRequestDto request) {

        // 이미 비밀번호 인증으로 들어온 후에 정보 수정을 할 수 있기 때문에 따로 확인 x
        UserEntity user = userRepository.findByEmail(email)
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        CompanyEntity company = null;
        if (request.getCompanyName() != null) {
            company = companyRepository.findByCompanyName(request.getCompanyName())
                .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));
        }

        RankEntity rank = null;
        if (company != null && request.getRankName() != null) {
            rank = rankRepository.findByCompany_CompanyNameAndRankName(request.getCompanyName(), request.getRankName())
                .orElseThrow(() -> new CustomException(ErrorCode.RANK_NOT_FOUND));
        }

        user.updateProfile(request, company, rank);

    }

    @Override
    public UserInfoResponseDto getUser(String email) {

        UserEntity user = userRepository.findByEmail(email)
            .orElseThrow(() -> new CustomException(ErrorCode.USER_NOT_FOUND));

        return UserInfoResponseDto.from(user);
    }
}
