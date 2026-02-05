-- ============================================
-- 더미 데이터 삽입 스크립트 (스키마 기반)
-- INSERT IGNORE를 사용하여 중복 시 오류 없이 건너뜁니다.
-- ============================================

-- 비밀번호는 BCrypt로 인코딩된 'password123' 입니다
-- $2a$12$bkiW0ZCBjNDCXCLQtCiinOKyWqHbfSyljqDK5iJrieHYn6FfzCo1K

-- ============================================
-- 1. 기업 (Companies) 삽입
-- ============================================
INSERT IGNORE INTO companies (
    company_id,
    company_name,
    access_code,
    culture_fit,
    created_at,
    last_modified_at,
    created_by,
    last_modified_by
) VALUES
(UUID_TO_BIN(UUID()), '삼성전자', '1111', '기술 중심의 협업 문화', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '카카오', '2222', '수평적이고 자유로운 소통', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '네이버', '3333', '성장과 도전을 중시하는 문화', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '쿠팡', '4444', '데이터 기반의 빠른 의사결정', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '배달의민족', '5555', '송파구에서 일 잘하는 방법', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '토스', '6666', '자율과 책임의 워크 에틱', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '당근마켓', '7777', '이웃과 함께하는 따뜻한 문화', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '라인플러스', '8888', '글로벌 협업과 다양성 존중', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '직방', '9999', '혁신적인 주거 문화 선도', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '야놀자', '1010', '놀이 문화를 새롭게 정의', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '무신사', '2020', '패션과 기술의 결합', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '버킷플레이스', '3030', '누구나 예쁜 집에 사는 세상', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '뱅크샐러드', '4040', '금융의 장벽을 낮추는 기술', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '마켓컬리', '5050', '품질 중심의 정직한 유통', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '하이퍼커넥트', '6060', '전 세계를 연결하는 비디오 기술', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '업비트', '7070', '투명한 가산자산 거래 환경', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '샌드박스', '8080', '크리에이터 중심의 생태계', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '쏘카', '9090', '모빌리티 혁신을 통한 공유 경제', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '뤼이드', '1212', 'AI를 통한 개인화 교육', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')),
(UUID_TO_BIN(UUID()), '직다방', '3434', '효율적인 오피스 매칭 문화', NOW(), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'));

-- ============================================
-- 2. 직급 (Ranks) 삽입
-- ============================================
INSERT INTO ranks (rank_id, company_id, rank_name, level, created_at, last_modified_at)
SELECT
    UUID_TO_BIN(UUID()),
    c.company_id,
    r.name,
    r.lvl,
    NOW(),
    NOW()
FROM companies c
JOIN (
    -- 1. 그룹 A: 전통적인 직급 (사원~부장)
    SELECT 'Group_A' as type, '사원' as name, 1 as lvl UNION ALL
    SELECT 'Group_A', '대리', 2 UNION ALL
    SELECT 'Group_A', '과장', 3 UNION ALL
    SELECT 'Group_A', '차장', 4 UNION ALL
    SELECT 'Group_A', '부장', 5 UNION ALL

    -- 2. 그룹 B: IT/유연한 직급 (Junior~Lead)
    SELECT 'Group_B', 'Junior', 1 UNION ALL
    SELECT 'Group_B', 'Senior', 2 UNION ALL
    SELECT 'Group_B', 'Lead', 3 UNION ALL
    SELECT 'Group_B', 'Principal', 4 UNION ALL

    -- 3. 그룹 C: 수평적 매니저 체계 (매니저~팀장)
    SELECT 'Group_C', '매니저', 1 UNION ALL
    SELECT 'Group_C', '시니어 매니저', 2 UNION ALL
    SELECT 'Group_C', '팀장', 3
) r ON (
    CASE
        WHEN c.company_name IN ('삼성전자', '쿠팡', '무신사', '마켓컬리', '업비트', '직방')
            THEN r.type = 'Group_A'
        WHEN c.company_name IN ('카카오', '네이버', '라인플러스', '배달의민족', '토스', '당근마켓', '하이퍼커넥트', '뤼이드')
            THEN r.type = 'Group_B'
        ELSE r.type = 'Group_C'
    END
)
WHERE NOT EXISTS (
    SELECT 1 FROM ranks r2 WHERE r2.company_id = c.company_id AND r2.rank_name = r.name
);

-- ============================================
-- 3. 사용자 (Users) 삽입
-- 비밀번호: password123 ($2a$12$bkiW0ZCBjNDCXCLQtCiinOKyWqHbfSyljqDK5iJrieHYn6FfzCo1K)
-- role: SERVICEADMIN, COMPANYADMIN, USER
-- ============================================

-- 0. 서비스 관리자 (Service Admin)
INSERT IGNORE INTO users (user_id, email, name, password, phone_number, birth, manner_temp, is_approved, role, created_at, last_modified_at) VALUES
(UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), 'admin@admin.com', '테스트', '$2a$12$bkiW0ZCBjNDCXCLQtCiinOKyWqHbfSyljqDK5iJrieHYn6FfzCo1K', '01012345678', '20200202', 36.5, b'1', 'SERVICEADMIN', NOW(), NOW());

-- 1. 각 회사당 COMPANYADMIN 1명 생성
INSERT IGNORE INTO users (user_id, email, name, password, phone_number, birth, manner_temp, is_approved, role, company_id, rank_id, created_at, last_modified_at)
SELECT
    UUID_TO_BIN(UUID()),
    CONCAT('admin@',
           CASE c.company_name
               WHEN '삼성전자' THEN 'samsung.com'
               WHEN '카카오' THEN 'kakao.com'
               WHEN '네이버' THEN 'naver.com'
               WHEN '쿠팡' THEN 'coupang.com'
               WHEN '배달의민족' THEN 'woowahan.com'
               WHEN '토스' THEN 'toss.im'
               WHEN '당근마켓' THEN 'daangn.com'
               WHEN '라인플러스' THEN 'linecorp.com'
               WHEN '직방' THEN 'zigbang.com'
               WHEN '야놀자' THEN 'yanolja.com'
               WHEN '무신사' THEN 'musinsa.com'
               WHEN '버킷플레이스' THEN 'bucketplace.net'
               WHEN '뱅크샐러드' THEN 'banksalad.com'
               WHEN '마켓컬리' THEN 'kurlycorp.com'
               WHEN '하이퍼커넥트' THEN 'hyperconnect.com'
               WHEN '업비트' THEN 'upbit.com'
               WHEN '샌드박스' THEN 'sandbox.co.kr'
               WHEN '쏘카' THEN 'socar.kr'
               WHEN '뤼이드' THEN 'riiid.co'
               WHEN '직다방' THEN 'jikdabang.com'
               ELSE 'test-company.com'
               END
    ),
    CONCAT(c.company_name, ' 관리자'),
    '$2a$12$bkiW0ZCBjNDCXCLQtCiinOKyWqHbfSyljqDK5iJrieHYn6FfzCo1K',
    '01000000000', '19850101', 40.0, b'1', 'COMPANYADMIN',
    c.company_id,
    (SELECT rank_id FROM ranks WHERE company_id = c.company_id ORDER BY level DESC LIMIT 1),
    NOW(), NOW()
FROM companies c;

-- 2. 각 회사당 일반 USER 10명 생성
-- 위와 동일한 CASE 문 로직을 사용하여 이메일 도메인을 설정
INSERT IGNORE INTO users (user_id, email, name, password, phone_number, birth, manner_temp, is_approved, role, company_id, rank_id, created_at, last_modified_at)
SELECT
    UUID_TO_BIN(UUID()),
    CONCAT('user', n.num, '@',
           CASE c.company_name
               WHEN '삼성전자' THEN 'samsung.com'
               WHEN '카카오' THEN 'kakao.com'
               WHEN '네이버' THEN 'naver.com'
               WHEN '쿠팡' THEN 'coupang.com'
               WHEN '배달의민족' THEN 'woowahan.com'
               WHEN '토스' THEN 'toss.im'
               WHEN '당근마켓' THEN 'daangn.com'
               WHEN '라인플러스' THEN 'linecorp.com'
               -- (중략: 관리자 쿼리와 동일한 도메인 리스트)
               ELSE 'test-user.com'
               END
    ),
    CONCAT(c.company_name, ' 사원', n.num),
    '$2a$12$bkiW0ZCBjNDCXCLQtCiinOKyWqHbfSyljqDK5iJrieHYn6FfzCo1K',
    CONCAT('010', LPAD(n.num, 8, '0')), '19950101', 36.5, b'1', 'USER',
    c.company_id,
    (SELECT rank_id FROM ranks WHERE company_id = c.company_id ORDER BY level ASC LIMIT 1),
    NOW(), NOW()
FROM companies c
    CROSS JOIN (
    SELECT 1 AS num UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5
    UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9 UNION ALL SELECT 10
    ) n;

-- 3. 일반 사용자 USER 100명 생성
INSERT IGNORE INTO users (user_id, email, name, password, phone_number, birth, manner_temp, is_approved, role, company_id, rank_id, created_at, last_modified_at)
SELECT
    UUID_TO_BIN(UUID()),
    CONCAT('gen_user', n1.num + (n2.num * 10), '@gmail.com'), -- gen_user0~99@gmail.com
    CONCAT('일반사용자', n1.num + (n2.num * 10)),
    '$2a$12$bkiW0ZCBjNDCXCLQtCiinOKyWqHbfSyljqDK5iJrieHYn6FfzCo1K', -- password123
    CONCAT('0101', LPAD(n1.num + (n2.num * 10), 7, '0')), -- 고유 전화번호
    '19980505',
    36.5,
    b'1',
    'USER',
    NULL, -- 기업 정보 없음
    NULL,  -- 직급 정보 없음
    NOW(),
    NOW()
FROM
    (SELECT 0 AS num UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4
     UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) n1
CROSS JOIN
    (SELECT 0 AS num UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4
     UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) n2;

-- ============================================
-- 3-1. 학습 통계 (Learning Statistics) 초기화
-- ============================================
INSERT IGNORE INTO learning_statistics (user_id, score_comprehension, score_accuracy, score_etiquette, score_expression, score_clarity, total_vocab_count, total_simul_count)
SELECT
    u.user_id,
    0, 0, 0, 0, 0, 0, 0
FROM users u
WHERE u.company_id IS NOT NULL;

-- ============================================
-- 3-1. 기업 OJT 정책 (Company OJT Policy) 삽입
-- ============================================
INSERT INTO company_ojt_policy (
    policy_id, year, version, req_dec_count, req_simul_count, min_score,
    effective_from, effective_to, is_active, company_id, created_at, last_modified_at
)
SELECT
    UUID_TO_BIN(UUID()),
    v.year,
    v.version,
    v.req_dec,
    v.req_simul,
    v.min_s,
    v.start_d,
    v.end_d,
    v.active,
    c.company_id,
    NOW(),
    NOW()
FROM companies c
CROSS JOIN (
    -- v1: 2023년 초기 정책
    SELECT UUID_TO_BIN(UUID()) as generated_policy_id, 2023 as year, 'v1' as version, 10 as req_dec, 5 as req_simul, 60 as min_s, '2023-01-01' as start_d, '2023-12-31' as end_d, false as active
    UNION ALL
    -- v2: 2024년 상반기 정책
    SELECT UUID_TO_BIN(UUID()) as generated_policy_id, 2024, 'v2', 15, 8, 70, '2024-01-01', '2024-06-30', false
    UNION ALL
    -- v3: 2024년 하반기 정책
    SELECT UUID_TO_BIN(UUID()) as generated_policy_id, 2024, 'v3', 20, 10, 75, '2024-07-01', '2024-12-31', false
    UNION ALL
    -- v4: 2025년 현재 활성화된 정책
    SELECT UUID_TO_BIN(UUID()) as generated_policy_id, 2025, 'v4', 25, 15, 80, '2025-01-01', '2025-12-31', true
) v
WHERE NOT EXISTS (
    SELECT 1 FROM company_ojt_policy p
    WHERE p.company_id = c.company_id
    AND p.year = v.year
    AND p.version = v.version
);

-- ============================================
-- 3-3. 사용자 OJT 진행 상태 (User OJT Progress) 초기화
-- ============================================
INSERT IGNORE INTO user_ojt_progress (progress_id, pass_deck_count, simul_count, total_score, status, completed_at, is_active, user_id, company_id, policy_id, created_at, last_modified_at)
SELECT
    (SELECT UUID_TO_BIN(UUID())),
    0, 0, 0,
    'IN_PROGRESS',
    NULL,
    TRUE,
    u.user_id,
    u.company_id,
    p.policy_id,
    NOW(),
    NOW()
FROM users u
JOIN company_ojt_policy p ON u.company_id = p.company_id
WHERE
    u.role = 'USER' AND p.is_active = TRUE;


-- ============================================
-- 4. 시뮬레이션 시나리오 (Scenarios) 삽입
-- ============================================
INSERT INTO simul_scenarios (scenario_id, category, channel, title, description, instruction, created_at, created_by, last_modified_at, last_modified_by)
SELECT
    UUID_TO_BIN(UUID()),
    T.category,
    T.channel,
    T.title,
    T.description,
    T.instruction,
    NOW(),
    UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'),
    NOW(),
    UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')
FROM (
    -- 1. [STUDENT / MESSENGER] 캡스톤 디자인 팀 회의 소집
    SELECT 'STUDENT' as category, 'MESSENGER' as channel, '캡스톤 디자인 팀 회의 소집 및 안건 공유' as title, '팀장으로서 팀원들에게 회의 일정을 제안하고 안건을 공유하는 메시지입니다.' as description,
    '[등장인물 및 역할]\n1. 김수현 (팀원 / shkim@univ.ac.kr): 디자인 담당 학생\n2. 이민호 (팀원 / mhlee@univ.ac.kr): 개발 담당 학생\n3. 박지성 (지도교수 / jspark@univ.ac.kr): 프로젝트 자문\n\n[기초 자료]\n- 핵심 내용: 중간 발표 준비를 위한 오프라인 회의 소집 및 역할 분담\n- 기한: 내일 14:00까지 일정 가능 여부 회신\n- 첨부파일: (없음)\n- 권장 공적 어휘: 회신, 재고, 소집\n\n미션 1: [이해력] 팀원들이 즉각 확인할 수 있도록 적절하게 호출(Mention) 하세요.\n미션 2: [명확도/공적 매너] 회의 목적, 시간, 장소를 번호를 매겨 가독성 있게 작성하세요.\n미션 3: [정확도/표현력] 기한 내 회신이 필요함을 명시하고 제시된 공적 어휘를 사용하세요.' as instruction
    UNION ALL
    -- 2. [STUDENT / MAIL] 성적 이의 신청
    SELECT 'STUDENT', 'MAIL', '성적 이의 신청 및 확인 요청', '기말고사 성적 확인 후 채점 기준에 대해 정중히 여쭤보는 메일입니다.',
    '[등장인물 및 역할]\n1. 김철수 (교수 / cskim@univ.ac.kr): 강의 담당 교수\n2. 이영희 (조교 / yhlee@univ.ac.kr): 성적 관리 보조\n3. 학과사무실 (공용 / admin@univ.ac.kr): 정정 기간 행정 지원\n\n[기초 자료]\n- 핵심 내용: 기말고사 3번 문항 채점 결과 재검토 요청\n- 기한: 성적 정정 마감일 전까지\n- 첨부파일: (없음)\n- 권장 공적 어휘: 혜량, 재고, 송구하오나\n\n미션 1: [이해력] 상황과 직급에 적절한 수신자와 참조자를 결정하여 설정하세요.\n미션 2: [명확도/공적 매너] 학번과 성명이 포함된 제목과 격식 있는 첫인사를 작성하세요.\n미션 3: [정확도/표현력] 논리적인 근거를 명시하고 제시된 공적 어휘를 사용하여 본문을 작성하세요.\n미션 4: [형식/공적 매너] 교수님의 검토 시간을 배려하는 정중한 맺음말로 마무리하세요.'
    UNION ALL
    -- 3. [NEW_EMPLOYEE / MESSENGER] 사내 첫 인사
    SELECT 'NEW_EMPLOYEE', 'MESSENGER', '신입 사원 부서 메신저 첫 인사', '팀 메신저에 초대된 후 팀원들에게 처음으로 드리는 인사말입니다.',
    '[등장인물 및 역할]\n1. 박지민 (팀장): 부서 총괄 상급자\n2. 최강석 (대리): 사수 및 실무 선배\n3. 팀원 전원: 협업 대상 동료\n\n[기초 자료]\n- 핵심 내용: 입사 소감 및 앞으로의 포부\n- 기한: 금일 오전 내\n- 첨부파일: (없음)\n- 권장 공적 어휘: 일조, 경청, 배움\n\n미션 1: [이해력] @팀원 전체를 언급하며 상황에 적절한 채널 예절을 지키세요.\n미션 2: [명확도/공적 매너] 본인의 소속과 역할을 명확히 소개하는 인사를 작성하세요.\n미션 3: [정확도/표현력] 배우겠다는 자세와 기여 의지를 권장 어휘를 활용해 표현하세요.'
    UNION ALL
    -- 4. [NEW_EMPLOYEE / MAIL] 연차 휴가 신청
    SELECT 'NEW_EMPLOYEE', 'MAIL', '개인 사유로 인한 연차 신청', '팀장님께 개인 사정으로 인한 연차 사용 승인을 요청하는 메일입니다.',
    '[등장인물 및 역할]\n1. 최강석 (팀장 / kschoi@company.com): 연차 승인권자\n2. 김나래 (대리 / nrkim@company.com): 업무 대행자\n3. 인사팀 (공용 / hr@company.com): 근태 관리 담당\n\n[기초 자료]\n- 핵심 내용: 11월 25일 연차 사용 및 인수인계 계획\n- 기한: 휴가 시작 3일 전까지 상신\n- 첨부파일: (없음)\n- 권장 공적 어휘: 상신, 부재, 대행\n\n미션 1: [이해력] 직속 상사와 대행자, 참조 부서를 정확히 설정하세요.\n미션 2: [명확도/공적 매너] 일자가 포함된 제목과 정중한 첫인사를 작성하세요.\n미션 3: [정확도/표현력] 업무 백업 계획을 명시하고 제시된 공적 어휘를 사용하세요.\n미션 4: [형식/공적 매너] 긴급 연락처를 남기고 정중한 맺음말로 마무리하세요.'
    UNION ALL
    -- 5. [NEW_EMPLOYEE / MAIL] 주간 업무 보고
    SELECT 'NEW_EMPLOYEE', 'MAIL', '금주 업무 진행 현황 보고', '한 주간 진행한 업무 내용과 차주 계획을 보고하는 정기 메일입니다.',
    '[등장인물 및 역할]\n1. 이은정 (파트장 / ejlee@company.com): 직속 상급자\n2. 박지민 (팀장 / jmpark@company.com): 부서 총괄\n3. 김나래 (대리 / nrkim@company.com): 파트 동료\n\n[기초 자료]\n- 핵심 내용: 신규 페이지 와이어프레임 작성 완료 및 데이터 분석 보고\n- 기한: 금일 18:00까지\n- 첨부파일: 2026_주간보고서_기획팀_신입.pdf\n- 권장 공적 어휘: 금일, 차주, 상기\n\n미션 1: [이해력] 보고 라인과 공유 대상을 구분하여 수신/참조를 설정하세요.\n미션 2: [명확도/공적 매너] 주차와 성명이 포함된 제목과 격식 있는 인사를 작성하세요.\n미션 3: [정확도/표현력] 업무 성과를 불렛 포인트로 명시하고 제시된 어휘를 사용하세요.\n미션 4: [형식/공적 매너] 첨부파일을 언급하고 지시사항을 여쭙는 맺음말로 마무리하세요.'
    UNION ALL
    -- 6. [COMPANY / MAIL] 타 부서 협업 요청
    SELECT 'COMPANY', 'MAIL', '신규 프로젝트 관련 타 부서 자료 요청', '디자인 팀에 신규 프로젝트에 필요한 브랜드 가이드 자료를 요청합니다.',
    '[등장인물 및 역할]\n1. 정유미 (디자인팀장 / ym_jung@design.com): 협업 승인권자\n2. 한상우 (대리 / swhan@design.com): 실무 담당자\n3. 최강석 (본인 부서 팀장 / kschoi@company.com): 파트너십 공유자\n\n[기초 자료]\n- 핵심 내용: 캠페인용 브랜드 로고 원본 및 색상 가이드라인 요청\n- 기한: 이번 주 목요일 17:00\n- 첨부파일: (없음)\n- 권장 공적 어휘: 송부, 협조, 귀 부서\n\n미션 1: [이해력] 상대 부서의 팀장과 담당자를 구분하여 수신/참조를 설정하세요.\n미션 2: [명확도/공적 매너] 요청 목적을 제목에 명시하고 타 부서 예절에 맞는 인사를 작성하세요.\n미션 3: [정확도/표현력] 자료의 필요 용도와 기한을 명시하고 권장 어휘를 사용하세요.\n미션 4: [형식/공적 매너] 원활한 협조에 대한 감사와 정중한 맺음말로 마무리하세요.'
    UNION ALL
    -- 7. [COMPANY / MESSENGER] 회의 일정 변경 공지
    SELECT 'COMPANY', 'MESSENGER', '긴급 회의 일정 변경 안내', '예정된 미팅 시간이 겹쳐 부득이하게 회의를 1시간 미루는 공지입니다.',
    '[등장인물 및 역할]\n1. 박지민 (팀장): 소집권자\n2. 프로젝트 TFT 전원: 참석자\n3. 이은정 (파트장): 일정 조율 공유자\n\n[기초 자료]\n- 핵심 내용: 오후 2시 회의 -> 3시로 연기 (장소 동일)\n- 기한: 회의 시작 1시간 전까지 공지\n- 첨부파일: (없음)\n- 권장 공적 어휘: 부득이하게, 조율, 양해\n\n미션 1: [이해력] 모든 회의 관계자를 포함하여 즉시 공지하세요.\n미션 2: [명확도/공적 매너] 긴급함을 알리는 머리말과 변경된 정보를 강조하여 작성하세요.\n미션 3: [정확도/표현력] 사유를 간결히 밝히고 제시된 공적 어휘를 사용하세요.\n미션 4: [형식/공적 매너] 갑작스러운 일정 변경에 대한 진심 어린 양해를 구하세요.'
    UNION ALL
    -- 8. [COMPANY / MAIL] 외부 업체 미팅 제안
    SELECT 'COMPANY', 'MAIL', '신규 서비스 도입을 위한 파트너사 미팅 제안', '협력 업체에 서비스 도입 논의를 위한 대면 미팅을 제안하는 메일입니다.',
    '[등장인물 및 역할]\n1. 한상우 (대표 / swhan@partner.com): 외부 업체 대표\n2. 영업팀 (공용 / sales@partner.com): 실무 연락 채널\n3. 박지민 (팀장 / jmpark@company.com): 내부 보고 대상\n\n[기초 자료]\n- 핵심 내용: AI 솔루션 시연 및 견적 협의\n- 기한: 금주 내 회신 요청\n- 첨부파일: 서비스_소개서_및_협력제안서.pdf\n- 권장 공적 어휘: 귀사, 제언, 조율\n\n미션 1: [이해력] 외부 대표와 실무팀, 내부 상급자를 수신/참조에 적절히 배치하세요.\n미션 2: [명확도/공적 매너] 회사명과 용건이 분명한 제목, 외부 격식에 맞는 인사를 작성하세요.\n미션 3: [정확도/표현력] 미팅 후보 일시를 2개 이상 제안하고 권장 어휘를 활용하세요.\n미션 4: [형식/공적 매너] 첨부파일을 안내하고 긍정적인 회신을 유도하는 맺음말을 작성하세요.'
    UNION ALL
    -- 9. [STUDENT / MAIL] 취업 추천서 부탁
    SELECT 'STUDENT', 'MAIL', '교수님께 취업 추천서 작성 요청', '기업 취업을 위해 교수님께 추천서를 부탁드리는 메일입니다.',
    '[등장인물 및 역할]\n1. 박성진 (교수 / sjpark@univ.ac.kr): 추천서 작성자\n2. 취업지원센터 (공용 / job@univ.ac.kr): 행정 공유\n3. 이영희 (조교 / yhlee@univ.ac.kr): 학적 확인 보조\n\n[기초 자료]\n- 핵심 내용: 삼성전자 인턴 지원용 추천서 요청\n- 기한: 12월 5일까지\n- 첨부파일: 이력서_홍길동.pdf, 활동_요약본.docx\n- 권장 어휘: 송부, 혜량, 사뢰오며\n\n미션 1: [이해력] 교수님께 직접 요청하되 행정 절차를 위한 참조를 포함하세요.\n미션 2: [명확도/공적 매너] 본인의 소속과 안부 인사를 포함한 격식 있는 서두를 작성하세요.\n미션 3: [정확도/표현력] 추천서가 필요한 배경을 명시하고 권장 어휘를 사용하세요.\n미션 4: [형식/공적 매너] 참고 자료 첨부를 안내하고 정중하게 작성을 부탁드리며 마무리하세요.'
    UNION ALL
    -- 10. [NEW_EMPLOYEE / MAIL] 업무 기기 고장 수리 요청
    SELECT 'NEW_EMPLOYEE', 'MAIL', '법인 노트북 고장으로 인한 수리/교체 요청', '지급받은 노트북의 하드웨어 결함으로 인해 IT 지원팀에 수리를 요청합니다.',
    '[등장인물 및 역할]\n1. 김헬프 (IT담당 / it_support@company.com): 실무자\n2. IT팀장 (공용 / it_lead@company.com): 자산 승인권자\n3. 최강석 (대리 / kschoi@company.com): 부서 보고 대상\n\n[기초 자료]\n- 핵심 내용: 노트북 전원 불량 점검 및 대체 기기 요청\n- 기한: 금일 중 확인\n- 첨부파일: 기기고장_사진.jpg\n- 권장 어휘: 장애, 점검, 수령\n\n미션 1: [이해력] IT 담당자와 자산 승인권자, 내부 사수를 적절히 배치하세요.\n미션 2: [명확도/공적 매너] 자산번호가 포함된 제목과 정중한 첫인사를 작성하세요.\n미션 3: [정확도/표현력] 장애 증상을 구체적으로 기술하고 권장 어휘를 활용하세요.\n미션 4: [형식/공적 매너] 대여 기기 수령 절차를 여쭈며 정중하게 마무리하세요.'
) T
WHERE NOT EXISTS (
    SELECT 1 FROM simul_scenarios s WHERE s.title = T.title
);


-- ============================================
-- 5. 시나리오 요구사항 (Scenario Requirements) 삽입
-- ============================================
INSERT IGNORE INTO simul_scenario_requirements (requirement_id, scenario_scenario_id, require_attachment, min_attachment_count, attachment_title, require_deadline, deadline_type, deadline_description, require_recipient_role, min_recipient_rank, require_subject, subject_hint, require_greeting, require_closing, difficulty_level, target_mode, is_valid, created_at, created_by, last_modified_at, last_modified_by)
SELECT
    ROW_NUMBER() OVER(ORDER BY s.created_at) AS requirement_id,
    s.scenario_id,
    T.require_attachment, T.min_attachment_count, T.attachment_title,
    T.require_deadline, T.deadline_type, T.deadline_description,
    T.require_recipient_role, T.min_recipient_rank,
    T.require_subject, T.subject_hint,
    T.require_greeting, T.require_closing,
    T.difficulty_level, T.target_mode, T.is_valid,
    NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47')
FROM simul_scenarios s
JOIN (
    -- 1. 캡스톤 디자인 팀 회의
    SELECT '캡스톤 디자인 팀 회의 소집 및 안건 공유' as title, b'0' as require_attachment, 0 as min_attachment_count, NULL as attachment_title, b'1' as require_deadline, 'RELATIVE' as deadline_type, '내일 14:00까지' as deadline_description, b'0' as require_recipient_role, 0 as min_recipient_rank, b'0' as require_subject, '' as subject_hint, b'1' as require_greeting, b'1' as require_closing, 'EASY' as difficulty_level, 'STUDENT' as target_mode, b'1' as is_valid
    UNION ALL
    -- 2. 성적 이의 신청
    SELECT '성적 이의 신청 및 확인 요청', b'0', 0, NULL, b'0', 'RELATIVE', '', b'1', 3, b'1', '[강의명] 성적 이의 신청 문의 - 학번/이름', b'1', b'1', 'HARD', 'STUDENT', b'1'
    UNION ALL
    -- 3. 사내 첫 인사 (메신저)
    SELECT '신입 사원 부서 메신저 첫 인사', b'0', 0, NULL, b'0', 'RELATIVE', '', b'0', 0, b'0', '', b'1', b'1', 'EASY', 'NEW_EMPLOYEE', b'1'
    UNION ALL
    -- 4. 연차 휴가 신청
    SELECT '개인 사유로 인한 연차 신청', b'0', 0, NULL, b'1', 'DATE', '휴가 시작일', b'1', 4, b'1', '[연차신청] 11/25(금) 연차 사용 신청 - 성명', b'1', b'1', 'MEDIUM', 'NEW_EMPLOYEE', b'1'
    UNION ALL
    -- 5. 주간 업무 보고
    SELECT '금주 업무 진행 현황 보고', b'1', 1, '2026_주간보고서_기획팀_신입.pdf', b'1', 'RELATIVE', '매주 금요일 퇴근 전', b'1', 4, b'1', '[주간보고] 2월 1주차 업무 보고 - 성명', b'1', b'1', 'MEDIUM', 'NEW_EMPLOYEE', b'1'
    UNION ALL
    -- 6. 타 부서 협업 요청
    SELECT '신규 프로젝트 관련 타 부서 자료 요청', b'0', 0, NULL, b'1', 'RELATIVE', '목요일 오후 5시까지', b'1', 4, b'1', '[협조요청] 캠페인 관련 브랜드 가이드 자료 송부 요청', b'1', b'1', 'MEDIUM', 'COMPANY', b'1'
    UNION ALL
    -- 7. 회의 일정 변경 공지 (메신저)
    SELECT '긴급 회의 일정 변경 안내', b'0', 0, NULL, b'0', 'RELATIVE', '', b'0', 0, b'0', '', b'1', b'1', 'EASY', 'COMPANY', b'1'
    UNION ALL
    -- 8. 외부 업체 미팅 제안
    SELECT '신규 서비스 도입을 위한 파트너사 미팅 제안', b'1', 1, '서비스_소개서_및_협력제안서.pdf', b'1', 'RELATIVE', '금주 내 회신', b'1', 5, b'1', '[미팅제안] 서비스 도입 및 시연 관련 미팅 일정 협의의 건', b'1', b'1', 'HARD', 'COMPANY', b'1'
    UNION ALL
    -- 9. 취업 추천서 부작
    SELECT '교수님께 취업 추천서 작성 요청', b'1', 2, '이력서_홍길동.pdf, 활동_요약본.docx', b'1', 'DATETIME', '지원 마감 일시', b'1', 3, b'1', '[추천서요청] 학번_성함 - 기업 지원 추천서 작성 요청', b'1', b'1', 'HARD', 'STUDENT', b'1'
    UNION ALL
    -- 10. 기기 고장 수리 요청
    SELECT '법인 노트북 고장으로 인한 수리/교체 요청', b'1', 1, '기기고장_사진.jpg', b'0', 'RELATIVE', '', b'1', 2, b'1', '[IT지원] 법인 기기 고장 점검 및 수리 요청의 건', b'1', b'1', 'EASY', 'NEW_EMPLOYEE', b'1'
) T ON s.title = T.title;

-- ============================================
-- 6. 단어 (Words) 삽입
-- ============================================
INSERT IGNORE INTO words (word_id, word_term, word_description, word_example_sentence)
VALUES
    -- 비즈니스 기본 용어
    (1, '컨펌', '상사나 고객에게 승인을 받는 것', '이 기획안은 부장님께 컨펌 받으셨습니까?'),
    (2, 'CC', 'Carbon Copy의 약자로 참조 수신자를 뜻함', '관련 부서장님들도 CC로 넣어주세요.'),
    (3, 'FYI', 'For Your Information의 약자로 참고하라는 의미', 'FYI, 내일 회의 시간이 변경되었습니다.'),
    (4, 'ASAP', 'As Soon As Possible의 약자로 가능한 빨리라는 의미', '이 보고서는 ASAP으로 제출해주세요.'),
    (5, '리마인드', '잊지 않도록 다시 한번 상기시키는 것', '회의 시작 전에 참석자들에게 리마인드 메일 보내주세요.'),
    (6, '파이프라인', '진행 중이거나 예정된 프로젝트나 거래의 목록', '현재 영업 파이프라인에 5건의 딜이 있습니다.'),
    (7, '피드백', '업무 결과에 대한 평가나 의견', '클라이언트로부터 긍정적인 피드백을 받았습니다.'),
    (8, 'KPI', 'Key Performance Indicator의 약자로 핵심성과지표', '이번 분기 KPI 달성률은 85%입니다.'),
    (9, '레퍼런스', '참고 자료나 사례', '비슷한 프로젝트 레퍼런스를 찾아봐주세요.'),
    (10, '어젠다', '회의에서 논의할 주제 목록', '오늘 회의 어젠다는 3가지입니다.'),

    -- 이메일 관련 용어
    (11, '수신', '메일을 받는 사람', '수신자를 정확히 확인해주세요.'),
    (12, '발신', '메일을 보내는 사람', '발신자 이름이 표시되지 않습니다.'),
    (13, '회신', '받은 메일에 대해 답장하는 것', '빠른 회신 부탁드립니다.'),
    (14, '전달', '받은 메일을 다른 사람에게 보내는 것', '이 메일을 팀원들에게 전달해주세요.'),
    (15, '첨부', '메일에 파일을 함께 보내는 것', '첨부파일을 확인해주세요.'),

    -- 비즈니스 매너 용어
    (16, '귀사', '상대방의 회사를 높여 부르는 말', '귀사의 발전을 기원합니다.'),
    (17, '폐사', '자신의 회사를 낮추어 부르는 말', '폐사에서 제안드리는 내용입니다.'),
    (18, '상기', '위에서 말한 것을 가리킴', '상기 내용을 검토해주시기 바랍니다.'),
    (19, '하기', '아래에서 말할 것을 가리킴', '하기 사항을 확인해주세요.'),
    (20, '금번', '이번을 뜻하는 공식적 표현', '금번 프로젝트에 참여하게 되어 영광입니다.');

-- [그룹 1: 시간, 일정 및 업무 진행]
INSERT INTO words (word_term, word_description, word_example_sentence)
SELECT T.term, T.description, T.example
FROM (
    SELECT '금일' as term, '오늘을 격식 있게 표현한 말' as description, '금일 회의 자료를 송부드립니다.' as example UNION ALL
    SELECT '익일', '다음 날을 의미하는 표현', '익일 오전까지 회신 부탁드립니다.' UNION ALL
    SELECT '명일', '내일의 격식 있는 표현', '명일 중으로 처리 완료하겠습니다.' UNION ALL
    SELECT '전일', '어제의 격식 있는 표현', '전일 요청하신 건에 대해 답변드립니다.' UNION ALL
    SELECT '차일', '바로 다음 날 또는 정해진 날', '차일 내로 입금 확인이 필요합니다.' UNION ALL
    SELECT '금주', '이번 주', '금주 내에 피드백 부탁드립니다.' UNION ALL
    SELECT '차주', '다음 주', '차주 중으로 미팅 일정을 잡겠습니다.' UNION ALL
    SELECT '전주', '지난 주', '전주 대비 매출이 상승했습니다.' UNION ALL
    SELECT '당월', '이번 달', '당월 실적 보고를 준비해 주세요.' UNION ALL
    SELECT '익월', '다음 달', '비용은 익월 초에 정산됩니다.' UNION ALL
    SELECT '전월', '지난 달', '전월 실적을 검토 중입니다.' UNION ALL
    SELECT '분기', '1년을 4등분한 3개월 기간', '1분기 목표를 달성했습니다.' UNION ALL
    SELECT '반기', '한 해의 절반(6개월)', '하반기 채용 시장이 열렸습니다.' UNION ALL
    SELECT '금번', '이번 기회나 이번 차례', '금번 프로젝트는 매우 중요합니다.' UNION ALL
    SELECT '차석', '다음 자리 또는 두 번째 순서', '차석 회의는 오후에 진행됩니다.' UNION ALL
    SELECT '상시', '항상 또는 평소에', '상시 모니터링 체계를 가동 중입니다.' UNION ALL
    SELECT '수시', '필요할 때마다 그때그때', '수시로 업무 보고를 해주세요.' UNION ALL
    SELECT '정기', '일정한 기간마다 반복됨', '정기 점검이 예정되어 있습니다. ' UNION ALL
    SELECT '비정기', '정해지지 않은 때에 일어남', '비정기적인 미팅이 잡혔습니다.' UNION ALL
    SELECT '착수', '일을 시작함', '신규 사업 착수 보고서를 작성하세요.' UNION ALL
    SELECT '완료', '일을 끝마침', '개발이 완료되어 검수를 시작합니다.' UNION ALL
    SELECT '지연', '시간이 늦어짐', '서버 장애로 배송이 지연되고 있습니다.' UNION ALL
    SELECT '보류', '처리를 미룸', '해당 안건은 일단 보류하겠습니다.' UNION ALL
    SELECT '잠정', '확정 전 임시로 정함', '잠정 일정을 공유드립니다.' UNION ALL
    SELECT '진척', '업무가 나아가는 정도', '업무 진척 상황을 알려주세요.' UNION ALL
    SELECT '촉구', '빨리 하도록 재촉함', '답변을 촉구하는 메일을 보냈습니다.' UNION ALL
    SELECT '독촉', '일이나 채무를 재촉함', '거래처에 대금 독촉을 진행했습니다.' UNION ALL
    SELECT '조율', '의견이나 일정을 맞춤', '미팅 시간을 조율 중입니다.' UNION ALL
    SELECT '협의', '함께 의논함', '팀장님과 협의 후 결정하겠습니다.' UNION ALL
    SELECT '합의', '의견이 일치함', '양사 간 합의가 도래했습니다.' UNION ALL
    SELECT '조정', '상황에 맞게 고침', '예산안 조정이 필요합니다.' UNION ALL
    SELECT '기한', '마감 시간', '제출 기한을 엄수해 주세요.' UNION ALL
    SELECT '납기', '물건을 내는 시기', '납기일 준수가 가장 중요합니다.' UNION ALL
    SELECT '경과', '시간이 지나감', '사건 경과를 보고해 주세요.' UNION ALL
    SELECT '도래', '어떤 시기가 닥쳐옴', '계약 만료 시점이 도래했습니다.' UNION ALL
    SELECT '임박', '머지않아 닥침', '마감 시간이 임박했습니다.' UNION ALL
    SELECT '연장', '기간을 늘림', '계약 기간 연장을 요청합니다.' UNION ALL
    SELECT '단축', '기간을 줄임', '공기 단축 방안을 마련하세요.' UNION ALL
    SELECT '유예', '일을 실행하는 데 날짜를 늦춤', '납입 유예 신청을 했습니다.' UNION ALL
    SELECT '공지', '널리 알림', '사내 공지 사항을 확인하세요.' UNION ALL
    SELECT '전파', '내용을 널리 퍼뜨림', '회의 내용을 전 부서에 전파하세요.' UNION ALL
    SELECT '회람', '여러 사람이 돌려봄', '문서를 회람하여 서명해 주세요.' UNION ALL
    SELECT '수합', '자료를 모음', '설문 결과를 수합 중입니다.' UNION ALL
    SELECT '송부', '물건이나 서류를 보냄', '견적서를 메일로 송부했습니다.' UNION ALL
    SELECT '발송', '물건이나 편지를 보냄', '상품 발송이 완료되었습니다.' UNION ALL
    SELECT '수신', '보낸 것을 받음', '메일 수신 여부를 확인해 주세요.' UNION ALL
    SELECT '발신', '우편이나 전보를 보냄', '발신인 성명을 기재해 주세요.' UNION ALL
    SELECT '회신', '답변을 보냄', '확인 후 조속한 회신 바랍니다.' UNION ALL
    SELECT '재송', '다시 보냄', '파일이 안 열려 재송 부탁드립니다.' UNION ALL
    SELECT '누락', '기입해야 할 것이 빠짐', '데이터 누락이 발견되었습니다.'
) T
WHERE NOT EXISTS (
    SELECT 1 FROM words w WHERE w.word_term = T.term AND w.word_description = T.description
);

-- [그룹 2: 문서, 결재 및 행정]
INSERT INTO words (word_term, word_description, word_example_sentence)
SELECT T.term, T.description, T.example
FROM (
    SELECT '기안' as term, '문서를 작성하여 결재를 올림' as description, '해당 건에 대해 기안해 주세요.' as example UNION ALL
    SELECT '상신', '윗사람에게 보고서를 올림', '결재 문서를 상신했습니다.' UNION ALL
    SELECT '결재', '결정권자가 승인함', '부장님 결재가 진행 중입니다.' UNION ALL
    SELECT '전결', '위임받아 대신 결재함', '이 건은 과장 전결 사항입니다.' UNION ALL
    SELECT '후결', '나중에 결재를 받음', '급한 건이라 후결로 처리했습니다.' UNION ALL
    SELECT '대결', '부재 시 대신 결재함', '팀장님 휴가로 대결 처리합니다.' UNION ALL
    SELECT '반려', '결재를 승인하지 않고 되돌림', '기획안이 반려되었습니다.' UNION ALL
    SELECT '재가', '왕이나 상급자의 허가', '회장님 재가를 기다리고 있습니다.' UNION ALL
    SELECT '가결', '안건이 통과됨', '이사회에서 안건이 가결되었습니다.' UNION ALL
    SELECT '부결', '안건이 거부됨', '예산 증액안이 부결되었습니다.' UNION ALL
    SELECT '의결', '회의에서 결정함', '본 안건은 의결이 필요합니다.' UNION ALL
    SELECT '상정', '토의할 안건을 내놓음', '새 안건을 회의에 상정합니다.' UNION ALL
    SELECT '수정', '잘못된 것을 고침', '오타를 수정하여 재발송했습니다.' UNION ALL
    SELECT '보완', '부족한 것을 채움', '보고서 내용을 보완해 주세요.' UNION ALL
    SELECT '갱신', '새롭게 바꿈', '임대차 계약을 갱신했습니다.' UNION ALL
    SELECT '폐기', '버리거나 없앰', '중요 서류는 파쇄 폐기합니다.' UNION ALL
    SELECT '보존', '잘 보호하여 간직함', '회계 서류는 5년간 보존합니다.' UNION ALL
    SELECT '비치', '비치하여 두어 보게 함', '안내 책자를 비치했습니다.' UNION ALL
    SELECT '기재', '문서에 적음', '필수 정보를 정확히 기재해 주세요.' UNION ALL
    SELECT '명시', '분명하게 드러내어 적음', '계약서에 위약금을 명시했습니다.' UNION ALL
    SELECT '첨부', '다른 문서를 덧붙임', '참고 자료를 첨부했습니다.' UNION ALL
    SELECT '별첨', '본문 외에 따로 붙임', '세부 내용은 별첨을 참조하세요.' UNION ALL
    SELECT '참조', '참고로 함', '팀장님을 참조에 넣어 메일 보내세요.' UNION ALL
    SELECT '회람', '돌려가며 읽음', '공문을 전 직원에게 회람하세요.' UNION ALL
    SELECT '공람', '공개적으로 여러 사람이 봄', '게시판에 공람 처리했습니다.' UNION ALL
    SELECT '서면', '글로 된 서류', '서면 계약 체결이 원칙입니다.' UNION ALL
    SELECT '구두', '말로 직접 전함', '구두로 먼저 보고드렸습니다.' UNION ALL
    SELECT '대면', '직접 얼굴을 봄', '대면 미팅을 제안드립니다.' UNION ALL
    SELECT '유선', '전화 통화', '자세한 사항은 유선 문의 바랍니다.' UNION ALL
    SELECT '부재', '자리에 없음', '담당자 부재로 메모 남깁니다.' UNION ALL
    SELECT '소관', '맡은 바 범위', '이 업무는 저희 부서 소관입니다.' UNION ALL
    SELECT '유관', '관계가 있음', '유관 부서 협조를 요청합니다.' UNION ALL
    SELECT '대외', '외부와의 관계', '대외 협력 업무를 수행합니다.' UNION ALL
    SELECT '대내', '내부와의 관계', '대내 공지용 문서입니다.' UNION ALL
    SELECT '공식', '국가나 사회가 인정함', '공식 입장을 발표했습니다.' UNION ALL
    SELECT '비공식', '공식이 아님', '비공식 채널로 접촉 중입니다.' UNION ALL
    SELECT '기밀', '비밀로 유지해야 함', '해당 자료는 1급 기밀입니다.' UNION ALL
    SELECT '보안', '안전을 유지함', '문서 보안에 신경 써 주세요.' UNION ALL
    SELECT '사본', '원본을 복사한 것', '통장 사본을 제출해 주세요.' UNION ALL
    SELECT '원본', '처음 작성한 문서', '원본 대조 확인이 필요합니다.' UNION ALL
    SELECT '부본', '예비로 만든 사본', '계약서 부본을 보관합니다.' UNION ALL
    SELECT '검토', '자세히 살피어 따짐', '제안서를 검토 중입니다.' UNION ALL
    SELECT '조사', '살펴서 알아봄', '시장 조사를 실시했습니다.' UNION ALL
    SELECT '분석', '얽힌 것을 풀어서 분석함', '데이터 분석 결과입니다.' UNION ALL
    SELECT '확인', '틀림없는지 살핌', '수량을 다시 확인해 주세요.' UNION ALL
    SELECT '인증', '공식적으로 증명함', 'KS 인증을 획득했습니다.' UNION ALL
    SELECT '승인', '옳다고 인정함', '지출 승인이 완료되었습니다.' UNION ALL
    SELECT '허가', '허락함', '시설물 사용 허가를 받았습니다.' UNION ALL
    SELECT '불허', '허락하지 않음', '예외 조항은 불허합니다.' UNION ALL
    SELECT '취소', '정했던 것을 없앰', '주문 취소를 요청합니다.'
) T
WHERE NOT EXISTS (
    SELECT 1 FROM words w WHERE w.word_term = T.term AND w.word_description = T.description
);

-- [그룹 3: 조직, 인적 자원 및 소통]
INSERT INTO words (word_term, word_description, word_example_sentence)
SELECT T.term, T.description, T.example
FROM (
    SELECT '임명' as term, '직책을 맡김' as description, '새 본부장을 임명했습니다.' as example UNION ALL
    SELECT '발령', '직무를 맡도록 지시함', '인사 발령이 났습니다.' UNION ALL
    SELECT '전보', '같은 직급 내 자리 이동', '기획팀으로 전보되었습니다.' UNION ALL
    SELECT '파견', '임시로 다른 곳에서 일함', '본사로 파견 근무를 나갑니다.' UNION ALL
    SELECT '상주', '늘 머물러 있음', '협력사 직원이 상주합니다.' UNION ALL
    SELECT '보직', '직무를 담당하게 함', '새로운 보직을 받았습니다.' UNION ALL
    SELECT '해임', '직위를 물러나게 함', '대표이사가 해임되었습니다.' UNION ALL
    SELECT '퇴직', '직장을 그만둠', '정년 퇴직 기념일입니다.' UNION ALL
    SELECT '사직', '스스로 사퇴함', '사직서를 제출했습니다.' UNION ALL
    SELECT '인수인계', '업무를 넘겨주고 받음', '꼼꼼한 인수인계 부탁드립니다.' UNION ALL
    SELECT '근태', '부지런함과 게으름', '근태 관리를 철저히 하세요.' UNION ALL
    SELECT '휴가', '쉬는 날', '여름 휴가 일정을 공유하세요.' UNION ALL
    SELECT '연차', '1년 단위 유급 휴가', '연차 소진을 권장합니다.' UNION ALL
    SELECT '공가', '공적인 이유의 휴가', '예비군 훈련으로 공가 냅니다.' UNION ALL
    SELECT '병가', '아파서 쉬는 휴가', '독감으로 병가를 신청합니다.' UNION ALL
    SELECT '조퇴', '일찍 퇴근함', '몸이 안 좋아 조퇴하겠습니다.' UNION ALL
    SELECT '외근', '밖에서 업무를 봄', '오후에는 외근이 예정되어 있습니다.' UNION ALL
    SELECT '출장', '먼 곳으로 업무를 나감', '해외 출장 보고서를 쓰세요.' UNION ALL
    SELECT '재택', '집에서 근무함', '오늘은 재택 근무일입니다.' UNION ALL
    SELECT '유연근무', '시간을 조절하여 근무함', '유연근무제를 도입했습니다.' UNION ALL
    SELECT '회식', '함께 음식을 먹음', '금일 팀 회식이 있습니다.' UNION ALL
    SELECT '면담', '서로 만나 이야기함', '개별 면담을 진행하겠습니다.' UNION ALL
    SELECT '개진', '의견을 열어 보임', '자유롭게 의견을 개진하세요.' UNION ALL
    SELECT '질의', '의문 나는 점을 물음', '질의 응답 시간을 갖겠습니다.' UNION ALL
    SELECT '답변', '물음에 대답함', '서면 답변서를 보냈습니다.' UNION ALL
    SELECT '보고', '업무 내용을 알림', '주간 업무 보고 시간입니다.' UNION ALL
    SELECT '지시', '할 일을 시킴', '지시 사항을 이행해 주세요.' UNION ALL
    SELECT '권고', '권하고 제안함', '사직 권고를 받았습니다.' UNION ALL
    SELECT '시정', '잘못을 바로잡음', '시정 조치 요구서를 보냈습니다.' UNION ALL
    SELECT '준수', '지키고 따름', '사내 규정을 준수하세요.' UNION ALL
    SELECT '위반', '어기어 벗어남', '계약 위반에 따른 책임입니다.' UNION ALL
    SELECT '포상', '칭찬하고 상을 줌', '우수 사원 포상을 실시합니다.' UNION ALL
    SELECT '징계', '허물에 대해 벌을 줌', '징계 위원회가 열렸습니다.' UNION ALL
    SELECT '경고', '주의를 줌', '구두 경고 조치를 취했습니다.' UNION ALL
    SELECT '교육', '가르치고 기름', '법정 의무 교육 기간입니다.' UNION ALL
    SELECT '연수', '연구하고 닦음', '신입 사원 연수를 떠납니다.' UNION ALL
    SELECT '채용', '사람을 뽑아 씀', '경력직 수시 채용 중입니다.' UNION ALL
    SELECT '면접', '직접 만나서 평가함', '1차 실무진 면접입니다.' UNION ALL
    SELECT '합격', '조건에 맞음', '최종 합격을 축하드립니다.' UNION ALL
    SELECT '탈락', '뽑히지 못함', '아쉽게도 서류 탈락했습니다.' UNION ALL
    SELECT '내정', '속으로 이미 정함', '후임자가 이미 내정되었습니다.' UNION ALL
    SELECT '공석', '자리가 빔', '현재 과장직이 공석입니다.' UNION ALL
    SELECT '충원', '사람을 보충함', '인원 충원이 시급합니다.' UNION ALL
    SELECT '감원', '사람을 줄임', '조직 개편으로 감원을 진행합니다.' UNION ALL
    SELECT '승진', '직위가 오름', '차장으로 승진했습니다.' UNION ALL
    SELECT '특진', '특별히 승진함', '실적 우수로 특진했습니다.' UNION ALL
    SELECT '누락', '승진 등에서 빠짐', '이번 인사에서 누락되었습니다.' UNION ALL
    SELECT '직위', '직무상의 위치', '현재 직위는 대리입니다.' UNION ALL
    SELECT '직책', '맡은 바 책임', '팀장이라는 직책을 맡았습니다.' UNION ALL
    SELECT '직군', '직무 성격이 같은 무리', '개발 직군 역량 강화입니다.'
) T
WHERE NOT EXISTS (
    SELECT 1 FROM words w WHERE w.word_term = T.term AND w.word_description = T.description
);

-- [그룹 4: 비용, 경제 및 업무 성과]
INSERT INTO words (word_term, word_description, word_example_sentence)
SELECT T.term, T.description, T.example
FROM (
    SELECT '예산' as term, '미리 계산한 비용' as description, '예산 범위 내에서 집행하세요.' as example UNION ALL
    SELECT '집행', '돈을 실제로 씀', '마케팅 예산을 집행했습니다.' UNION ALL
    SELECT '정산', '비용을 계산하여 마침', '출장비 정산을 완료하세요.' UNION ALL
    SELECT '품의', '비용 사용을 허가받음', '노트북 구매 품의를 올렸습니다.' UNION ALL
    SELECT '영수', '받아서 간직함', '영수증을 꼭 챙기세요.' UNION ALL
    SELECT '환급', '돌려줌', '부가세 환급을 신청했습니다.' UNION ALL
    SELECT '단가', '한 단위의 가격', '단가 계약을 체결했습니다.' UNION ALL
    SELECT '총액', '모두 합한 금액', '계약 총액은 일억 원입니다.' UNION ALL
    SELECT '차액', '금액의 차이', '미지급 차액을 입금해 주세요.' UNION ALL
    SELECT '미납', '내지 않음', '대금이 미납된 상태입니다.' UNION ALL
    SELECT '체납', '기한이 지나도록 안 냄', '세금을 체납하면 안 됩니다.' UNION ALL
    SELECT '매출', '판매한 금액', '목표 매출을 달성했습니다.' UNION ALL
    SELECT '매입', '물건을 사들임', '매입 원가가 상승했습니다.' UNION ALL
    SELECT '손익', '손해와 이익', '손익 분기점을 넘겼습니다.' UNION ALL
    SELECT '영업이익', '영업을 통해 번 돈', '영업이익이 크게 늘었습니다.' UNION ALL
    SELECT '당기순이익', '최종적으로 남은 이익', '당기순이익 흑자 전환입니다.' UNION ALL
    SELECT '흑자', '수입이 지출보다 많음', '3년 연속 흑자 경영입니다.' UNION ALL
    SELECT '적자', '지출이 수입보다 많음', '영업 적자가 누적되었습니다.' UNION ALL
    SELECT '비용절감', '돈을 아낌', '전사적으로 비용절감을 실천합니다.' UNION ALL
    SELECT '증액', '금액을 늘림', '홍보비를 증액했습니다.' UNION ALL
    SELECT '감액', '금액을 줄임', '불필요한 지출을 감액합니다.' UNION ALL
    SELECT '견적', '비용을 예상해 봄', '여러 업체에서 견적을 받으세요.' UNION ALL
    SELECT '비교견적', '둘 이상의 견적을 비교함', '비교견적서를 첨부하세요.' UNION ALL
    SELECT '단가', '물건 하나값', '단가 인하 협상 중입니다.' UNION ALL
    SELECT '성과', '이루어 낸 결과', '성과급을 지급하기로 했습니다.' UNION ALL
    SELECT '지표', '어떤 기준이 되는 수치', 'KPI 지표를 설정하세요.' UNION ALL
    SELECT '달성', '목적을 이룸', '개인 목표를 100% 달성했습니다.' UNION ALL
    SELECT '미달', '기준에 못 미침', '기대 실적에 미달했습니다.' UNION ALL
    SELECT '초과', '기준을 넘음', '예산을 초과하여 사용했습니다.' UNION ALL
    SELECT '부진', '성과가 나쁨', '판매 부진 사유를 보고하세요.' UNION ALL
    SELECT '리스크', '위험 요소', '잠재적 리스크에 대비하세요.' UNION ALL
    SELECT '대안', '대신할 방안', '차선책 대안을 마련하세요.' UNION ALL
    SELECT '현황', '현재의 상황', '재고 현황을 파악해 주세요.' UNION ALL
    SELECT '추이', '변화해 가는 과정', '시장 추이를 살피고 있습니다.' UNION ALL
    SELECT '동향', '움직이는 방향', '업계 동향 보고서입니다.' UNION ALL
    SELECT '전망', '앞날을 내다봄', '내년 경기 전망이 어둡습니다.' UNION ALL
    SELECT '계획', '앞으로 할 일', '연간 사업 계획을 세우세요.' UNION ALL
    SELECT '수립', '계획을 세워 세움', '전략을 수립하고 있습니다.' UNION ALL
    SELECT '이행', '계획을 실행함', '약속을 충실히 이행하세요.' UNION ALL
    SELECT '미이행', '실행하지 않음', '과업 미이행 시 불이익이 있습니다.' UNION ALL
    SELECT '검수', '물건을 확인하여 받음', '제품 검수 과정을 거칩니다.' UNION ALL
    SELECT '하자', '결함이나 흠', '하자 보수 기간입니다.' UNION ALL
    SELECT '담보', '책임을 맡음', '품질을 담보할 수 없습니다.' UNION ALL
    SELECT '책임', '맡아서 해야 할 의무', '모든 책임은 본사에 있습니다.' UNION ALL
    SELECT '권한', '권리와 범위', '수정 권한을 부여했습니다.' UNION ALL
    SELECT '위임', '권한을 넘겨줌', '업무 전권을 위임했습니다.' UNION ALL
    SELECT '소유', '자기 것으로 가짐', '지적 재산권 소유입니다.' UNION ALL
    SELECT '공유', '함께 가짐', '폴더 공유를 설정했습니다.' UNION ALL
    SELECT '독점', '혼자 다 가짐', '시장을 독점하고 있습니다.' UNION ALL
    SELECT '경쟁', '서로 이기려 함', '경쟁 업체 분석이 필요합니다.'
) T
WHERE NOT EXISTS (
    SELECT 1 FROM words w WHERE w.word_term = T.term AND w.word_description = T.description
);

-- ============================================
-- 7. 단어장 (Decks) 삽입
-- deck_type: OFFICIAL, SHARED, PRIVATE
-- ============================================
INSERT IGNORE INTO decks (deck_id, deck_title, deck_type, deck_version, deck_req_study_count, words_count, owner_user_id, owner_company_id, created_at, last_modified_at)
VALUES
    -- 공식 단어장 (모든 사용자가 사용 가능)
    (UNHEX(REPLACE('dddd1111-1111-1111-1111-111111111111', '-', '')), '비즈니스 기본 용어', 'OFFICIAL', 1, 5, 10, NULL, NULL, NOW(), NOW()),
    (UNHEX(REPLACE('dddd2222-2222-2222-2222-222222222222', '-', '')), '이메일 작성 필수 용어', 'OFFICIAL', 1, 5, 5, NULL, NULL, NOW(), NOW()),
    (UNHEX(REPLACE('dddd3333-3333-3333-3333-333333333333', '-', '')), '비즈니스 매너 표현', 'OFFICIAL', 1, 5, 5, NULL, NULL, NOW(), NOW());

/*
    -- SSAFY 회사 공유 단어장
    (UNHEX(REPLACE('dddd4444-4444-4444-4444-444444444444', '-', '')), 'SSAFY 필수 용어', 'SHARED', 1, 10, 10, NULL, UNHEX(REPLACE('11111111-1111-1111-1111-111111111111', '-', '')), NOW(), NOW()),

    -- 삼성전자 회사 공유 단어장
    (UNHEX(REPLACE('dddd5555-5555-5555-5555-555555555555', '-', '')), '삼성전자 비즈니스 용어', 'SHARED', 1, 10, 10, NULL, UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', '')), NOW(), NOW()),
*/

/*
    -- 개인 단어장 (김싸피)
    (UNHEX(REPLACE('dddd6666-6666-6666-6666-666666666666', '-', '')), '내가 정리한 용어', 'PRIVATE', 1, 5, 5, UNHEX(REPLACE('10000000-0000-0000-0000-000000000002', '-', '')), NULL, NOW(), NOW());
*/

-- ============================================
-- 8. 단어장-단어 매핑 (Deck Word Map) 삽입
-- ============================================
INSERT IGNORE INTO deck_word_map (deck_word_id, deck_id, word_id, created_at, last_modified_at)
VALUES
    -- 비즈니스 기본 용어 단어장 (1-10번 단어)
    (1, UNHEX(REPLACE('dddd1111-1111-1111-1111-111111111111', '-', '')), 1, NOW(), NOW()),
    (2, UNHEX(REPLACE('dddd1111-1111-1111-1111-111111111111', '-', '')), 2, NOW(), NOW()),
    (3, UNHEX(REPLACE('dddd1111-1111-1111-1111-111111111111', '-', '')), 3, NOW(), NOW()),
    (4, UNHEX(REPLACE('dddd1111-1111-1111-1111-111111111111', '-', '')), 4, NOW(), NOW()),
    (5, UNHEX(REPLACE('dddd1111-1111-1111-1111-111111111111', '-', '')), 5, NOW(), NOW()),
    (6, UNHEX(REPLACE('dddd1111-1111-1111-1111-111111111111', '-', '')), 6, NOW(), NOW()),
    (7, UNHEX(REPLACE('dddd1111-1111-1111-1111-111111111111', '-', '')), 7, NOW(), NOW()),
    (8, UNHEX(REPLACE('dddd1111-1111-1111-1111-111111111111', '-', '')), 8, NOW(), NOW()),
    (9, UNHEX(REPLACE('dddd1111-1111-1111-1111-111111111111', '-', '')), 9, NOW(), NOW()),
    (10, UNHEX(REPLACE('dddd1111-1111-1111-1111-111111111111', '-', '')), 10, NOW(), NOW()),

    -- 이메일 작성 필수 용어 단어장 (11-15번 단어)
    (11, UNHEX(REPLACE('dddd2222-2222-2222-2222-222222222222', '-', '')), 11, NOW(), NOW()),
    (12, UNHEX(REPLACE('dddd2222-2222-2222-2222-222222222222', '-', '')), 12, NOW(), NOW()),
    (13, UNHEX(REPLACE('dddd2222-2222-2222-2222-222222222222', '-', '')), 13, NOW(), NOW()),
    (14, UNHEX(REPLACE('dddd2222-2222-2222-2222-222222222222', '-', '')), 14, NOW(), NOW()),
    (15, UNHEX(REPLACE('dddd2222-2222-2222-2222-222222222222', '-', '')), 15, NOW(), NOW()),

    -- 비즈니스 매너 표현 단어장 (16-20번 단어)
    (16, UNHEX(REPLACE('dddd3333-3333-3333-3333-333333333333', '-', '')), 16, NOW(), NOW()),
    (17, UNHEX(REPLACE('dddd3333-3333-3333-3333-333333333333', '-', '')), 17, NOW(), NOW()),
    (18, UNHEX(REPLACE('dddd3333-3333-3333-3333-333333333333', '-', '')), 18, NOW(), NOW()),
    (19, UNHEX(REPLACE('dddd3333-3333-3333-3333-333333333333', '-', '')), 19, NOW(), NOW()),
    (20, UNHEX(REPLACE('dddd3333-3333-3333-3333-333333333333', '-', '')), 20, NOW(), NOW());

/*
    -- SSAFY 필수 용어 단어장 (1-10번 단어)
    (21, UNHEX(REPLACE('dddd4444-4444-4444-4444-444444444444', '-', '')), 1, NOW(), NOW()),
    (22, UNHEX(REPLACE('dddd4444-4444-4444-4444-444444444444', '-', '')), 2, NOW(), NOW()),
    (23, UNHEX(REPLACE('dddd4444-4444-4444-4444-444444444444', '-', '')), 3, NOW(), NOW()),
    (24, UNHEX(REPLACE('dddd4444-4444-4444-4444-444444444444', '-', '')), 4, NOW(), NOW()),
    (25, UNHEX(REPLACE('dddd4444-4444-4444-4444-444444444444', '-', '')), 5, NOW(), NOW()),
    (26, UNHEX(REPLACE('dddd4444-4444-4444-4444-444444444444', '-', '')), 6, NOW(), NOW()),
    (27, UNHEX(REPLACE('dddd4444-4444-4444-4444-444444444444', '-', '')), 7, NOW(), NOW()),
    (28, UNHEX(REPLACE('dddd4444-4444-4444-4444-444444444444', '-', '')), 8, NOW(), NOW()),
    (29, UNHEX(REPLACE('dddd4444-4444-4444-4444-444444444444', '-', '')), 9, NOW(), NOW()),
    (30, UNHEX(REPLACE('dddd4444-4444-4444-4444-444444444444', '-', '')), 10, NOW(), NOW()),

    -- 삼성전자 비즈니스 용어 단어장 (1-10번 단어)
    (31, UNHEX(REPLACE('dddd5555-5555-5555-5555-555555555555', '-', '')), 1, NOW(), NOW()),
    (32, UNHEX(REPLACE('dddd5555-5555-5555-5555-555555555555', '-', '')), 2, NOW(), NOW()),
    (33, UNHEX(REPLACE('dddd5555-5555-5555-5555-555555555555', '-', '')), 3, NOW(), NOW()),
    (34, UNHEX(REPLACE('dddd5555-5555-5555-5555-555555555555', '-', '')), 4, NOW(), NOW()),
    (35, UNHEX(REPLACE('dddd5555-5555-5555-5555-555555555555', '-', '')), 5, NOW(), NOW()),
    (36, UNHEX(REPLACE('dddd5555-5555-5555-5555-555555555555', '-', '')), 6, NOW(), NOW()),
    (37, UNHEX(REPLACE('dddd5555-5555-5555-5555-555555555555', '-', '')), 7, NOW(), NOW()),
    (38, UNHEX(REPLACE('dddd5555-5555-5555-5555-555555555555', '-', '')), 8, NOW(), NOW()),
    (39, UNHEX(REPLACE('dddd5555-5555-5555-5555-555555555555', '-', '')), 9, NOW(), NOW()),
    (40, UNHEX(REPLACE('dddd5555-5555-5555-5555-555555555555', '-', '')), 10, NOW(), NOW()),
*/

/*
    -- 개인 단어장 (16-20번 단어)
    (41, UNHEX(REPLACE('dddd6666-6666-6666-6666-666666666666', '-', '')), 16, NOW(), NOW()),
    (42, UNHEX(REPLACE('dddd6666-6666-6666-6666-666666666666', '-', '')), 17, NOW(), NOW()),
    (43, UNHEX(REPLACE('dddd6666-6666-6666-6666-666666666666', '-', '')), 18, NOW(), NOW()),
    (44, UNHEX(REPLACE('dddd6666-6666-6666-6666-666666666666', '-', '')), 19, NOW(), NOW()),
    (45, UNHEX(REPLACE('dddd6666-6666-6666-6666-666666666666', '-', '')), 20, NOW(), NOW());
*/

-- 테스트 문제
INSERT IGNORE INTO test_questions
(test_question_id, correct_answer, test_question_content, word_id, created_at, created_by, last_modified_at, last_modified_by, test_question)
VALUES
    (1, 1, '다음 중 "컨펌"의 의미로 올바른 것은?', 1, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (2, 2, '다음 중 "CC"의 의미로 올바른 것은?', 2, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (3, 3, '다음 중 "FYI"의 의미로 올바른 것은?', 3, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (4, 1, '다음 중 "ASAP"의 의미로 올바른 것은?', 4, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (5, 4, '다음 중 "리마인드"의 의미로 올바른 것은?', 5, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (6, 2, '다음 중 "파이프라인"의 의미로 올바른 것은?', 6, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (7, 1, '다음 중 "피드백"의 의미로 올바른 것은?', 7, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (8, 3, '다음 중 "KPI"의 의미로 올바른 것은?', 8, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (9, 2, '다음 중 "레퍼런스"의 의미로 올바른 것은?', 9, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (10, 4, '다음 중 "어젠다"의 의미로 올바른 것은?', 10, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (11, 1, '다음 중 "수신"의 의미로 올바른 것은?', 11, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (12, 2, '다음 중 "발신"의 의미로 올바른 것은?', 12, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (13, 3, '다음 중 "회신"의 의미로 올바른 것은?', 13, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (14, 4, '다음 중 "전달"의 의미로 올바른 것은?', 14, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (15, 1, '다음 중 "첨부"의 의미로 올바른 것은?', 15, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (16, 2, '다음 중 "귀사"의 의미로 올바른 것은?', 16, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (17, 3, '다음 중 "폐사"의 의미로 올바른 것은?', 17, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (18, 4, '다음 중 "상기"의 의미로 올바른 것은?', 18, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (19, 1, '다음 중 "하기"의 의미로 올바른 것은?', 19, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택'),
    (20, 2, '다음 중 "금번"의 의미로 올바른 것은?', 20, NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), NOW(), UUID_TO_BIN('909ed1ca-305b-44c1-9fc7-e059bdc45a47'), '단어 의미 선택');

-- 테스트 보기
INSERT IGNORE INTO test_choices
(test_choice_id, test_choice_content, test_choice_num, test_question_id)
VALUES
-- 1 컨펌
(1, '상사나 고객에게 승인을 받는 것', 1, 1),
(2, '회의를 연기하는 것', 2, 1),
(3, '자료를 공유하는 것', 3, 1),
(4, '업무를 분배하는 것', 4, 1),

-- 2 CC
(5, '숨은 참조 수신자', 1, 2),
(6, '참조 수신자', 2, 2),
(7, '메일 제목', 3, 2),
(8, '첨부파일', 4, 2),

-- 3 FYI
(9, '확인 요청', 1, 3),
(10, '즉시 처리 요청', 2, 3),
(11, '참고용 정보 전달', 3, 3),
(12, '회의 소집', 4, 3),

-- 4 ASAP
(13, '가능한 빨리', 1, 4),
(14, '나중에', 2, 4),
(15, '검토 후', 3, 4),
(16, '보류', 4, 4),

-- 5 리마인드
(17, '업무 취소', 1, 5),
(18, '일정 변경', 2, 5),
(19, '업무 위임', 3, 5),
(20, '다시 상기시키는 것', 4, 5),

-- 6 파이프라인
(21, '완료된 업무 목록', 1, 6),
(22, '진행 중인 프로젝트 목록', 2, 6),
(23, '회의 일정', 3, 6),
(24, '보고서 양식', 4, 6),

-- 7 피드백
(25, '업무 결과에 대한 의견', 1, 7),
(26, '업무 지시', 2, 7),
(27, '회의 기록', 3, 7),
(28, '계약서', 4, 7),

-- 8 KPI
(29, '연봉 기준', 1, 8),
(30, '업무 프로세스', 2, 8),
(31, '핵심성과지표', 3, 8),
(32, '조직 문화', 4, 8),

-- 9 레퍼런스
(33, '최종 결과물', 1, 9),
(34, '참고 자료', 2, 9),
(35, '계약 조건', 3, 9),
(36, '보고 일정', 4, 9),

-- 10 어젠다
(37, '회의록', 1, 10),
(38, '참석자 명단', 2, 10),
(39, '회의 장소', 3, 10),
(40, '회의 주제 목록', 4, 10),

-- 11 수신
(41, '메일을 받는 사람', 1, 11),
(42, '메일을 보내는 사람', 2, 11),
(43, '참조자', 3, 11),
(44, '관리자', 4, 11),

-- 12 발신
(45, '메일 수신자', 1, 12),
(46, '메일을 보내는 사람', 2, 12),
(47, '참조자', 3, 12),
(48, '관리자', 4, 12),

-- 13 회신
(49, '메일 삭제', 1, 13),
(50, '메일 전달', 2, 13),
(51, '답장', 3, 13),
(52, '첨부', 4, 13),

-- 14 전달
(53, '메일 저장', 1, 14),
(54, '메일 회신', 2, 14),
(55, '메일 삭제', 3, 14),
(56, '다른 사람에게 보내기', 4, 14),

-- 15 첨부
(57, '파일을 함께 보내는 것', 1, 15),
(58, '메일 삭제', 2, 15),
(59, '회신', 3, 15),
(60, '참조', 4, 15),

-- 16 귀사
(61, '자신의 회사', 1, 16),
(62, '상대방 회사', 2, 16),
(63, '협력사', 3, 16),
(64, '자회사', 4, 16),

-- 17 폐사
(65, '상대 회사', 1, 17),
(66, '고객사', 2, 17),
(67, '자신의 회사', 3, 17),
(68, '계열사', 4, 17),

-- 18 상기
(69, '아래 내용', 1, 18),
(70, '추가 내용', 2, 18),
(71, '예외 사항', 3, 18),
(72, '위에서 언급한 내용', 4, 18),

-- 19 하기
(73, '아래에서 말할 내용', 1, 19),
(74, '위의 내용', 2, 19),
(75, '요약', 3, 19),
(76, '결론', 4, 19),

-- 20 금번
(77, '지난번', 1, 20),
(78, '이번', 2, 20),
(79, '다음번', 3, 20),
(80, '장기', 4, 20);

-- ============================================
-- 9. 시뮬레이션 시도 (Simulation Attempts) 삽입
-- ============================================
INSERT IGNORE INTO simul_attempts (simul_attempt_id, simul_question, user_subject, user_cc, user_bcc, recipient_role, attachment_title, input_content, created_at, study_duration, ai_total_content, score, user_id, scenario_id, company_id)
VALUES
    -- 홍길동 시뮬레이션 시도 (3회)
    (UNHEX(REPLACE('aaaa0001-0000-0000-0000-000000000001', '-', '')), '상사에게 휴가 요청 메일을 작성해주세요', '연차 휴가 신청의 건', NULL, NULL, '팀장', NULL, '안녕하세요 팀장님, 개인 사정으로 연차 휴가를 신청드립니다.', NOW(), 300, '전반적으로 잘 작성되었습니다.', 85, UNHEX(REPLACE('20000000-0000-0000-0000-000000000002', '-', '')), UNHEX(REPLACE('55555555-5555-5555-5555-555555555551', '-', '')), UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', ''))),
    (UNHEX(REPLACE('aaaa0001-0000-0000-0000-000000000002', '-', '')), '프로젝트 진행 상황을 보고해주세요', '프로젝트 진행 현황 보고', NULL, NULL, '부장', 'progress_report.pdf', '안녕하세요 부장님, 현재 프로젝트 진행 상황을 보고드립니다.', NOW(), 450, '보고서 형식이 적절합니다.', 90, UNHEX(REPLACE('20000000-0000-0000-0000-000000000002', '-', '')), UNHEX(REPLACE('55555555-5555-5555-5555-555555555552', '-', '')), UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', ''))),
    (UNHEX(REPLACE('aaaa0001-0000-0000-0000-000000000003', '-', '')), '팀 회의 참석을 요청해주세요', '주간 팀 회의 참석 요청', NULL, NULL, '동료', NULL, '안녕하세요, 이번 주 팀 회의 일정 공유드립니다.', NOW(), 200, '간결하고 명확합니다.', 78, UNHEX(REPLACE('20000000-0000-0000-0000-000000000002', '-', '')), UNHEX(REPLACE('55555555-5555-5555-5555-555555555553', '-', '')), UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', ''))),

    -- 신사임당 시뮬레이션 시도 (2회)
    (UNHEX(REPLACE('aaaa0002-0000-0000-0000-000000000001', '-', '')), '거래처에 미팅을 요청해주세요', '비즈니스 미팅 요청의 건', NULL, NULL, '거래처담당자', 'proposal.pdf', '안녕하세요, 신규 사업 협력 관련 미팅을 요청드립니다.', NOW(), 600, '비즈니스 매너가 훌륭합니다.', 95, UNHEX(REPLACE('20000000-0000-0000-0000-000000000003', '-', '')), UNHEX(REPLACE('55555555-5555-5555-5555-555555555556', '-', '')), UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', ''))),
    (UNHEX(REPLACE('aaaa0002-0000-0000-0000-000000000002', '-', '')), '클라이언트 불만에 대응해주세요', 'RE: 서비스 관련 답변드립니다', NULL, NULL, '클라이언트', NULL, '안녕하세요, 불편을 드려 진심으로 사과드립니다.', NOW(), 500, '적절한 사과와 해결책 제시가 좋습니다.', 88, UNHEX(REPLACE('20000000-0000-0000-0000-000000000003', '-', '')), UNHEX(REPLACE('55555555-5555-5555-5555-555555555557', '-', '')), UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', '')));

-- ============================================
-- 10. 평가 점수 (Evaluation Scores) 삽입
-- ============================================
INSERT IGNORE INTO evaluation_scores (evaluation_id, score_comprehension, score_accuracy, score_etiquette, score_expression, score_clarity, simul_attempt_id, created_at, last_modified_at)
VALUES
    -- 홍길동 평가 점수 (3개)
    (UNHEX(REPLACE('bbbb0001-0000-0000-0000-000000000001', '-', '')), 85, 80, 90, 75, 82, UNHEX(REPLACE('aaaa0001-0000-0000-0000-000000000001', '-', '')), NOW(), NOW()),
    (UNHEX(REPLACE('bbbb0001-0000-0000-0000-000000000002', '-', '')), 88, 85, 92, 80, 87, UNHEX(REPLACE('aaaa0001-0000-0000-0000-000000000002', '-', '')), NOW(), NOW()),
    (UNHEX(REPLACE('bbbb0001-0000-0000-0000-000000000003', '-', '')), 78, 75, 85, 70, 80, UNHEX(REPLACE('aaaa0001-0000-0000-0000-000000000003', '-', '')), NOW(), NOW()),

    -- 신사임당 평가 점수 (2개)
    (UNHEX(REPLACE('bbbb0002-0000-0000-0000-000000000001', '-', '')), 95, 92, 98, 90, 94, UNHEX(REPLACE('aaaa0002-0000-0000-0000-000000000001', '-', '')), NOW(), NOW()),
    (UNHEX(REPLACE('bbbb0002-0000-0000-0000-000000000002', '-', '')), 88, 85, 95, 82, 90, UNHEX(REPLACE('aaaa0002-0000-0000-0000-000000000002', '-', '')), NOW(), NOW());
