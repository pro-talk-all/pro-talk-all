package com.ssafy.ipv6.backend.domain.ai.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ssafy.ipv6.backend.common.dto.ErrorCode;
import com.ssafy.ipv6.backend.common.exception.CustomException;
import com.ssafy.ipv6.backend.domain.ai.client.GmsClient;
import com.ssafy.ipv6.backend.domain.ai.dto.response.FeedbackResponseDto;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.ScenarioRequirementEntity;
import com.ssafy.ipv6.backend.domain.simulation.entity.SimulationAttemptEntity;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AiServiceImpl implements AiService{

    private final GmsClient gmsClient;
    private final ObjectMapper objectMapper = new ObjectMapper();
    // 요구조건 리스트 생성
    // 리스트 ->
    @Override
    public List<String> generateRequirements(ScenarioEntity scenario, String cultureFit, ScenarioRequirementEntity req) {
        // 컬처핏이 비어있을 경우를 대비한 기본값 처리
        String finalCultureFit = (cultureFit == null || cultureFit.isBlank())
                ? "부서 간의 협력과 긍정적인 파트너십을 강조하는 문구를 포함하세요."
                : cultureFit;

        String prompt = """
        비즈니스 커뮤니케이션 트레이닝을 위한 '메일 작성 미션 설계자'입니다.
        제공된 정보를 바탕으로 사용자가 5가지 핵심 지표에서 높은 점수를 얻을 수 있도록 미션(JSON)을 생성하세요.

        [1. 핵심 평가 지표 (evaluation_scores)]
        - 이해력(Comprehension): 상황에 적합한 직급의 수신자 및 참조자 판단 능력
        - 정확도(Accuracy): '명일', '귀사' 등 공적 어휘의 올바른 선택과 활용
        - 공적 매너(Public Manner): 첫인사/맺음말의 격식 및 정중한 쿠션어 사용
        - 표현력(Expression): 풍부한 비즈니스 문어체 활용 능력
        - 명확도(Clarity): 말머리 사용 및 결론 중심의 두괄식 구성

        [2. 시나리오 및 DB 제약 조건]
        - 제목: %s
        - 상황: %s
        - 컬처핏: %s

        [3. DB 기반 요건 (ScenarioRequirementEntity)]
        - 첨부필수: %b (최소 %d개)
        - 기한필수: %b (설명: %s)
        - 수신자직급필수: %b (최소직급코드: %d)
        - 제목가이드: %s
        - 인사말/맺음말 필수: 인사(%b), 맺음말(%b)
        - 컬처핏: %s

        [4. 출력 지침 (필수 준수)]
        1. **파일명 자동 생성**: '첨부필수'가 true일 경우, 상황(%s)에 어울리는 가상의 파일명을 최소 개수(%d)에 맞춰 생성하여 [기초 자료]에 포함하세요.
        2. **정답 노출 금지**: "예를 들어 ~와 같이 쓰세요" 같은 예시 문구를 절대 포함하지 마세요.
        3. **내부 데이터 노출 금지**: "최소직급코드(3)" 등의 시스템 용어 대신 "상급자" 등의 실무 용어를 사용하세요.
        4. **컬처핏**: 컬처핏을 고려하여 단순한 감사를 넘어 '철저한 성과 분석'이나 '동료의 전문성 존중' 같은 구체적인 태도를 본문에 한 문장 이상 포함하세요."
        5. **등장인물 설계**: 직급코드(%d)를 고려하여 3명을 생성하고, 역할만 설명하여 사용자가 수신/참조를 직접 판단하게 하세요.
        6. **사용할 공적 어휘**: 공적 메일에 사용하는 상황에 가장 적절한 단어(송부, 회신, 금일, 귀사, 재고, 혜량 등) 2~3개를 엄선하세요.

        [JSON 출력 구조]
        {
          "requirements": "[등장인물 및 역할]\\n1. 이름 (직함 / 이메일): 역할 설명\\n...\\n[기초 자료]\\n- 핵심 내용: ...\\n- 기한: %s\\n- 첨부파일: (생성된 파일명들)\\n- 권장 공적 어휘: ...\\n\\n미션 1: [이해력] 상황과 직급에 적절한 수신자와 참조자를 결정하여 설정하세요.\\n미션 2: [명확도/공적 매너] %s를 반영한 제목과 격식 있는 첫인사를 작성하세요.\\n미션 3: [정확도/표현력] %s를 명시하고 제시된 공적 어휘를 사용하여 본문을 작성하세요.\\n미션 4: [형식/공적 매너] 제시된 첨부파일을 언급하고 정중한 맺음말로 메일을 마무리하세요.\\n[컬처핏 미션]: ..."
        }
        """.formatted(
                scenario.getTitle(), // 시나리오 제목
                scenario.getDescription(), // 시나리오 상황
                finalCultureFit, // 컬처핏
                req.isRequireAttachment(), // 첨부필수
                req.getMinAttachmentCount(), // 최소개수
                req.isRequireDeadline(), // 기한필수
                req.getDeadlineDescription(), // 기한설명
                req.isRequireRecipientRole(), // 수신자직급필수
                req.getMinRecipientRank(), // 최소직급코드
                req.getSubjectHint(), // 제목가이드
                req.isRequireGreeting(), // 인사필수
                req.isRequireClosing(), // 맺음말필수
                finalCultureFit, // 컬처핏 미션
                scenario.getTitle(), // 파일명 생성 힌트용
                req.getMinAttachmentCount(), // 파일 개수
                req.getMinRecipientRank(), // 등장인물 설계용 직급코드
                req.getDeadlineDescription(), // 기한
                req.getSubjectHint(), // 제목가이드
                req.getDeadlineDescription() // 기한내용
        );
        // 파싱 전 응답 데이터, 시나리오 설명을 보내고 요구사항을 응답 받음
        String cleanedResponse = gmsClient.callGmsApi(prompt, "GENERATE");
        // 응답이 비어있을 경우 에러 처리

        if (cleanedResponse == null || cleanedResponse.isBlank()) {
            throw new CustomException(ErrorCode.AI_EMPTY_RESPONSE);
        }

        try {
            // JSON 파싱 및 데이터 추출 안정성 보강
            JsonNode rootNode = objectMapper.readTree(cleanedResponse);
            JsonNode reqNode = rootNode.path("requirements");

            if (reqNode.isMissingNode() || reqNode.isNull()) {
                throw new CustomException(ErrorCode.AI_EMPTY_RESPONSE);
            }

            // 텍스트 노드인 경우와 객체/배열인 경우를 모두 대응
            String requirementsStr = reqNode.isTextual() ? reqNode.asText() : reqNode.toString();

            return Arrays.stream(requirementsStr.split("\\\\n|\\n"))
                    .map(String::trim)
                    .filter(line -> !line.isEmpty())
                    .toList();
        } catch (Exception e){
            throw new CustomException(ErrorCode.AI_INTERNAL_SERVER_ERROR);
        }
    }

    @Override
    @Transactional(readOnly = true)
    public FeedbackResponseDto getFeedback(SimulationAttemptEntity attempt, String cultureFit) {
        // 피드백용 프롬프트 생성
        String feedbackPrompt = """
        비즈니스 커뮤니케이션 전문가로서, 사용자가 작성한 메일을 정밀 채점하고 피드백을 제공하세요.
        평가는 아래 제공된 [미션 가이드]를 절대적인 기준으로 삼아야 하며, 가이드 내에 포함된 '컬처핏 미션' 준수 여부를 엄격히 확인하세요.

        [1. 미션 가이드 (시나리오, 요구사항, 컬처핏 포함)]
        %s
        
        [2. 기업 컬처핏 (Culture Fit)]
        %s

        [3. 사용자가 작성한 메일 데이터]
        - 작성 제목: %s
        - 작성 본문: %s
        - 설정한 수신자: %s
        - 설정한 참조자: %s
        - 설정한 숨은참조자: %s
        - 첨부한 파일명: %s

        [4. 평가 지표]
        1) 이해력(Comprehension): 미션에 명시된 인물 관계에 따른 수신자/참조자 설정의 적절성
        2) 정확도(Accuracy): 날짜, 기한, 권장 공적 어휘 사용 및 첨부파일 일치 여부
        3) 공적 매너(Public Manner): 첫인사, 맺음말, 비즈니스 격식 및 컬처핏(동료 존중 등) 준수
        4) 표현력(Expression): 문어체 사용 및 전문성이 느껴지는 문장 구성
        5) 명확도(Clarity): 말머리 활용 및 메시지의 직관성

        [출력 지침]
        - 반드시 JSON 형식으로만 응답하세요.
        - 각 지표별 점수는 0~100점 사이로 책정하세요.
        - 컬처핏 미션의 유무는 가점의 요소로만 평가하세요.
        - '총평'은 사용자의 성장을 돕는 따뜻하지만 전문적인 어조로 작성하세요.
        - '개선 제언'은 구체적인 Before/After 예시를 포함하여 작성하세요.
        - 수신자가 되어 받은 메일에 대한 답장을 보내세요.
        - `reply_content`는 사용자의 메일 수준에 비례해야 합니다. 무례한 메일에는 냉소적인 답변을, 정중한 메일에는 호의적인 답변을 생성하세요.

        [JSON 출력 구조]
        {
            "reply_content: "안녕하세요, [학생이름] 학생. 보내준 공모전 계획서 잘 읽어보았습니다...",
            "total_score": 85,
            "evaluation": {
                "scoreComprehension": 90,
                "scoreAccuracy": 80,
                "scoreEtiquette": 85,
                "scoreExpression": 75,
                "scoreClarity": 95
            },
            "total_comment": "전체적인 메일 완성도가 높음.",
            "improvement_list": [
                            "제목에 [감사]와 같은 말머리를 넣으면 가독성이 더 높아집니다.",
                            "본문의 핵심 내용이 뒤에 배치되어 있습니다. 간결하게 두괄식으로 표현해 보세요.",
                            "맺음말 이후 정중한 마무리 인사가 빠져 있습니다."
                        ]
        }
        """.formatted(
                attempt.getSimulQuestion(),  // 시나리오, 요구사항, 컬처핏 미션이 모두 포함된 필드
                cultureFit, // 동적으로 결정된 컬처핏 주입
                attempt.getUserSubject(),
                attempt.getInputContent(),
                attempt.getRecipientRole(),
                attempt.getUserCc(),
                attempt.getUserBcc(),
                attempt.getAttachmentTitle() // 사용자가 입력한 첨부파일 제목 추가
        );
        // Pro 모델 모드(ANALYZE) 호출
        String jsonResponse = gmsClient.callGmsApi(feedbackPrompt, "ANALYZE");
        if (jsonResponse == null || jsonResponse.isBlank()) {
            throw new CustomException(ErrorCode.AI_EMPTY_RESPONSE);
        }

        try {
            return objectMapper.readValue(jsonResponse, FeedbackResponseDto.class);
        } catch (JsonProcessingException e) {
            // 파싱 실패 내부 로직 오류
            throw new CustomException(ErrorCode.AI_INTERNAL_SERVER_ERROR);
        }
    }
}
