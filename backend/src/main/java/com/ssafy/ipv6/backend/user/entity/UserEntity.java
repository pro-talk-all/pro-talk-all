package com.ssafy.ipv6.backend.user.entity;

import com.ssafy.ipv6.backend.auth.dto.Request.SignUpRequestDto;
import com.ssafy.ipv6.backend.company.entity.CompanyEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.ColumnDefault;

import java.util.UUID;

@Entity
@Table(name = "users")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class UserEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(columnDefinition = "BINARY(16)")
    private UUID userId;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column
    private String befoPassword;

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

    @Builder(access = AccessLevel.PRIVATE)
    private UserEntity(String email, String password, String name, String phoneNumber, String birth, CompanyEntity company) {
        this.email = email;
        this.password = password;
        this.name = name;
        this.phoneNumber = phoneNumber;
        this.birth = birth;
        this.company = company;
    }

    public static UserEntity fromGeneralUser(SignUpRequestDto request, String encodedPassword) {
        return UserEntity.builder()
            .email(request.getEmail())
            .password(encodedPassword)
            .name(request.getName())
            .phoneNumber(request.getPhoneNumber())
            .birth(request.getBirth())
            .build();
    }

    public static UserEntity fromCompanyUser(SignUpRequestDto request, String encodedPassword, CompanyEntity company) {
        return UserEntity.builder()
            .email(request.getEmail())
            .password(encodedPassword)
            .name(request.getName())
            .phoneNumber(request.getPhoneNumber())
            .birth(request.getBirth())
            .company(company)
            .build();
    }
}
