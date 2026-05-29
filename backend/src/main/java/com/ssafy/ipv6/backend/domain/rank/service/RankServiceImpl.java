package com.ssafy.ipv6.backend.domain.rank.service;

import com.ssafy.ipv6.backend.common.auth.dto.LoginUserDto;
import com.ssafy.ipv6.backend.common.auth.service.AuthService;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.company.repository.CompanyRepository;
import com.ssafy.ipv6.backend.domain.rank.dto.RankDto;
import com.ssafy.ipv6.backend.domain.rank.dto.request.CompanyRegisterRankRequestDto;
import com.ssafy.ipv6.backend.domain.rank.dto.response.CompanyRankListResponseDto;
import com.ssafy.ipv6.backend.domain.rank.entity.RankEntity;
import com.ssafy.ipv6.backend.domain.rank.repository.RankRepository;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class RankServiceImpl implements RankService {

  private final RankRepository rankRepository;
  private final CompanyRepository companyRepository;
  private final AuthService authService;

  @Override
  @Transactional
  public void registerRank(
      CompanyRegisterRankRequestDto request, LoginUserDto loginUser, UUID companyId) {

    authService.validateCompanyAdmin(loginUser, companyId);

    validateRankRegistration(request, companyId);
    CompanyEntity companyEntity = findCompanyOrThrow(companyId);

    List<RankEntity> rankEntities =
        request.getRanks().stream()
            .map(
                rankDto ->
                    RankEntity.from(companyEntity, rankDto.getRankName(), rankDto.getLevel()))
            .toList();

    rankRepository.saveAll(rankEntities);
  }

  @Override
  public CompanyRankListResponseDto getRanks(LoginUserDto loginUser, UUID companyId) {

    authService.validateCompanyAdmin(loginUser, companyId);

    List<RankEntity> rankEntities = rankRepository.findByCompany_CompanyId(companyId);

    return CompanyRankListResponseDto.of(rankEntities);
  }

  private void validateRankRegistration(CompanyRegisterRankRequestDto request, UUID companyId) {
    List<RankEntity> existingRanks = rankRepository.findByCompany_CompanyId(companyId);
    Set<String> existingNames =
        existingRanks.stream().map(RankEntity::getRankName).collect(Collectors.toSet());
    Set<Integer> existingLevels =
        existingRanks.stream().map(RankEntity::getLevel).collect(Collectors.toSet());

    Set<String> newNames = new HashSet<>();
    Set<Integer> newLevels = new HashSet<>();

    for (RankDto rankDto : request.getRanks()) {
      validateNewRankValue(newNames, rankDto.getRankName(), ErrorCode.DUPLICATE_RANK_NAME);
      validateNewRankValue(newLevels, rankDto.getLevel(), ErrorCode.DUPLICATE_RANK_LEVEL);
      validateExistingRankValue(
          existingNames, rankDto.getRankName(), ErrorCode.DUPLICATE_RANK_NAME);
      validateExistingRankValue(existingLevels, rankDto.getLevel(), ErrorCode.DUPLICATE_RANK_LEVEL);
    }
  }

  private CompanyEntity findCompanyOrThrow(UUID companyId) {
    return companyRepository
        .findByCompanyId(companyId)
        .orElseThrow(() -> new CustomException(ErrorCode.COMPANY_NOT_FOUND));
  }

  private <T> void validateNewRankValue(Set<T> values, T value, ErrorCode errorCode) {
    if (!values.add(value)) {
      throw new CustomException(errorCode);
    }
  }

  private <T> void validateExistingRankValue(Set<T> values, T value, ErrorCode errorCode) {
    if (values.contains(value)) {
      throw new CustomException(errorCode);
    }
  }
}
