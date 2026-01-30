package com.ssafy.ipv6.backend.domain.ai.service;

import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.ai.client.GmsClient;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AiServiceImpl implements AiService{

    private final GmsClient gmsClient;
    // 요구조건 리스트 생성
    // 리스트 ->
    @Override
    public List<String> generateRequirements(ScenarioEntity scenario, String cultureFit) {
        // description 을 포함한 프롬프트 생성
        String prompt = """
        비즈니스 메일 작성 시나리오 작가로서 다음 정보에 기반해 '요구사항' 1건만 JSON 배열로 응답해.

        [정보]
        - 카테고리: %s
        - 제목: %s
        - 상황: %s
        - 회사 컬처핏: %s

        [지시 사항]
        1. 한국어로, 설명 없이 JSON만 출력해.
        2. 'requirements' 필드 하나에 '수신자', '참조', '숨은참조', '첨부파일', '비즈니스매너' 5가지 내용을 포함해.
        3. 각 항목은 '\\n'으로 구분한 하나의 문자열로 구성해.
        4. '비즈니스매너'는 대상(상사/거래처 등)에 맞는 호칭과 비즈니스 어휘 사용 조건을 상세히 적어줘.
        5. 중요: '회사 컬처핏' 내용이 존재한다면, '비즈니스매너'의 마지막 줄에 해당 컬처핏을 반영한 구체적인 메일 작성 지시사항을 1개 추가해줘. (빈 값이라면 무시)

        [JSON 출력 구조]
        [
          {
            "requirements": "수신자: 공지윤(email@naver.com)\\n참조: 김지윤(email@google.com)\\n숨은 참조: 이지윤(email22@google.com)\\n첨부파일: 회의자료.pdf\\n비즈니스매너: ...(컬처핏 반영 지시사항 포함)"
          }
        ]
        """.formatted(scenario.getCategory(), scenario.getTitle(), scenario.getDescription(), cultureFit);

        // 파싱 전 응답 데이터, 시나리오 설명을 보내고 요구사항을 응답 받음
        String rawResponse = gmsClient.callGmsApi(prompt);

        // 응답이 비어있을 경우 에러 처리

        if (rawResponse == null || rawResponse.isBlank()) {
            throw new CustomException(ErrorCode.AI_EMPTY_RESPONSE);
        }

        try {
            // '\n' 기준으로 쪼개어 리스트 형태의 정제된 요구조건 반환
            return Arrays.stream(rawResponse.split("\n"))
                .filter(line -> !line.isBlank())
                .map(String::trim)
                .toList();
        } catch (Exception e){
            throw new CustomException(ErrorCode.AI_EMPTY_RESPONSE); // 응답에 유효한 문자열이 없음
        }
    }
}
