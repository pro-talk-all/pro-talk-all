package com.ssafy.ipv6.backend.config;

import com.ssafy.ipv6.backend.auth.annotation.LoginUser;
import com.ssafy.ipv6.backend.auth.dto.LoginUserDto;
import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import jakarta.annotation.PostConstruct;
import org.springdoc.core.utils.SpringDocUtils;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @PostConstruct
    public void init() {
        // @LoginUser로 주입받는 클래스 타입을 지정하여 Swagger 문서에서 숨깁니다.
        // UserInfo가 해당 클래스명이라면 아래와 같이 작성합니다.
        SpringDocUtils.getConfig().addAnnotationsToIgnore(LoginUser.class);

        // 만약 특정 클래스 타입 자체를 숨기고 싶다면:
        // SpringDocUtils.getConfig().addRequestWrapperToIgnore(UserInfo.class);
    }

    @Bean
    public OpenAPI openAPI() {
        String jwtSchemeName = "Authorization";

        // JWT 인증 설정
        SecurityRequirement securityRequirement = new SecurityRequirement().addList(jwtSchemeName);

        Components components = new Components()
                .addSecuritySchemes(jwtSchemeName, new SecurityScheme()
                        .name(jwtSchemeName)
                        .type(SecurityScheme.Type.HTTP)
                        .scheme("bearer")
                        .bearerFormat("JWT"));

        return new OpenAPI()
                .info(apiInfo())
                .addSecurityItem(securityRequirement)
                .components(components);
    }

    private Info apiInfo() {
        return new Info()
                .title("Protalkol API")
                .description("Protalkol 백엔드 API 문서")
                .version("v1.0.0");
    }
}
