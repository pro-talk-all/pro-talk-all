package com.ssafy.ipv6.backend.domain.rank.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.domain.rank.dto.request.CompanyRegistRankRequestDto;
import com.ssafy.ipv6.backend.domain.rank.dto.response.CompanyRankListResponseDto;
import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.rank.dto.RankDto;
import com.ssafy.ipv6.backend.domain.rank.entity.RankEntity;
import com.ssafy.ipv6.backend.domain.rank.respository.RankRepository;
import com.ssafy.ipv6.backend.domain.user.entity.UserRole;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class RankServiceImpl implements RankService {

    private final RankRepository rankRepository;
    private final CompanyRepository companyRepository;

    @Override
    @Transactional
    public void registRank(CompanyRegistRankRequestDto request, LoginUserDto loginUser, UUID companyId) {

        if (loginUser.getRole() != UserRole.COMPANYADMIN) {
            throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
        }

        if (!companyId.equals(loginUser.getCompanyId())) {
            throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
        }

        List<RankEntity> existingRanks = rankRepository.findByCompany_CompanyId(companyId);
        Set<String> existingNames = existingRanks.stream().map(RankEntity::getRankName).collect(Collectors.toSet());
        Set<Integer> existingLevels = existingRanks.stream().map(RankEntity::getLevel).collect(Collectors.toSet());

        Set<String> newNames = new HashSet<>();
        Set<Integer> newLevels = new HashSet<>();

        for (RankDto rankDto : request.getRanks()) {
            if (!newNames.add(rankDto.getRankName())) {
                throw new CustomException(ErrorCode.DUPLICATE_RANK_NAME);
            }
            if (!newLevels.add(rankDto.getLevel())) {
                throw new CustomException(ErrorCode.DUPLICATE_RANK_LEVEL);
            }
            if (existingNames.contains(rankDto.getRankName())) {
                throw new CustomException(ErrorCode.DUPLICATE_RANK_NAME);
            }
            if (existingLevels.contains(rankDto.getLevel())) {
                throw new CustomException(ErrorCode.DUPLICATE_RANK_LEVEL);
            }
        }

        CompanyEntity companyEntity = companyRepository.findByCompanyId(loginUser.getCompanyId())
            .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));

        List<RankEntity> rankEntities = request.getRanks().stream()
            .map(rankDto -> RankEntity.create(companyEntity, rankDto.getRankName(), rankDto.getLevel()))
            .toList();

        rankRepository.saveAll(rankEntities);
    }

    @Override
    public CompanyRankListResponseDto getRanks(LoginUserDto loginUser, UUID companyId) {

        if (loginUser.getRole() != UserRole.COMPANYADMIN) {
            throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
        }

        if (!companyId.equals(loginUser.getCompanyId())) {
            throw new CustomException(ErrorCode.FORBIDDEN_ACCESS);
        }

        List<RankEntity> rankEntities = rankRepository.findByCompany_CompanyId(loginUser.getCompanyId());

        return CompanyRankListResponseDto.of(rankEntities);
    }
}
