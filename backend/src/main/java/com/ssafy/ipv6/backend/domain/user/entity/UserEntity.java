package com.ssafy.ipv6.backend.domain.user.entity;

import com.ssafy.ipv6.backend.common.auth.dto.Request.SignUpRequestDto;
import com.ssafy.ipv6.backend.common.entity.BaseEntity;
import com.ssafy.ipv6.backend.domain.admin.dto.request.CreateCompanyAdminRequestDto;
import com.ssafy.ipv6.backend.domain.company.entity.CompanyEntity;
import com.ssafy.ipv6.backend.domain.rank.entity.RankEntity;
import com.ssafy.ipv6.backend.domain.user.dto.request.UserUpdateRequestDto;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.ColumnDefault;

@Entity
@Table(name = "users")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class UserEntity extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  @Column(columnDefinition = "BINARY(16)")
  private UUID userId;

  @Column(nullable = false, unique = true)
  private String email;

  @Column(nullable = false)
  private String password;

  @Column private String befoPassword;

  @Column(nullable = false)
  private String name;

  @Column(nullable = false)
  private String phoneNumber;

  @Column(nullable = false)
  private String birth;

  @Column
  @ColumnDefault("36.5")
  private float mannerTemp = 36.5f;

  @Column
  @ColumnDefault("false")
  private Boolean isApproved = false;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "company_id")
  private CompanyEntity company;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private UserRole role;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "rank_id")
  private RankEntity rank;

  @Builder(access = AccessLevel.PRIVATE)
  private UserEntity(
      String email,
      String password,
      String name,
      String phoneNumber,
      String birth,
      CompanyEntity company,
      RankEntity rank,
      UserRole role) {
    this.email = email;
    this.password = password;
    this.name = name;
    this.phoneNumber = phoneNumber;
    this.birth = birth;
    this.company = company;
    this.rank = rank;
    this.role = role;
  }

  public static UserEntity fromGeneralUser(SignUpRequestDto request, String encodedPassword) {
    return UserEntity.builder()
        .email(request.getEmail())
        .password(encodedPassword)
        .name(request.getName())
        .phoneNumber(request.getPhoneNumber())
        .birth(request.getBirth())
        .role(UserRole.USER)
        .build();
  }

  public static UserEntity fromCompanyUser(
      SignUpRequestDto request, String encodedPassword, CompanyEntity company, RankEntity rank) {
    return UserEntity.builder()
        .email(request.getEmail())
        .password(encodedPassword)
        .name(request.getName())
        .phoneNumber(request.getPhoneNumber())
        .birth(request.getBirth())
        .company(company)
        .rank(rank)
        .role(UserRole.USER)
        .build();
  }

  public static UserEntity fromCompanyAdmin(
      CreateCompanyAdminRequestDto request, String encodedPassword, CompanyEntity company) {
    return UserEntity.builder()
        .email(request.getEmail())
        .password(encodedPassword)
        .name(request.getName())
        .phoneNumber(request.getPhoneNumber())
        .birth(request.getBirth())
        .company(company)
        .role(UserRole.COMPANYADMIN)
        .build();
  }

  public void updateProfile(UserUpdateRequestDto request, String encodedPassword) {
    this.name = request.getName();
    this.phoneNumber = request.getPhoneNumber();
    this.password = encodedPassword;
  }

  public void approve() {
    this.isApproved = true;
  }

  public void removeFromCompany() {
    this.company = null;
    this.rank = null;
    this.isApproved = false;
  }
}
