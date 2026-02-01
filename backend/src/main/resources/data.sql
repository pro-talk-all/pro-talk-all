-- ============================================
-- 더미 데이터 삽입 스크립트 (스키마 기반)
-- INSERT IGNORE를 사용하여 중복 시 오류 없이 건너뜁니다.
-- ============================================

-- 비밀번호는 BCrypt로 인코딩된 'password123' 입니다
-- $2a$10$N9qo8uLOickgx2ZMRZoMy.Mrq4NU6dmNJG5E9WsVZjbPGR8nLrIHy

-- ============================================
-- 1. 기업 (Companies) 삽입
-- ============================================
INSERT IGNORE INTO companies (company_id, company_name, culture_fit, access_code, created_at, last_modified_at)
VALUES
    (UNHEX(REPLACE('11111111-1111-1111-1111-111111111111', '-', '')), 'SSAFY', '창의적이고 도전적인 문화', 'SSAFY2024', NOW(), NOW()),
    (UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', '')), '삼성전자', '혁신과 기술 중심', 'SAMSUNG2024', NOW(), NOW()),
    (UNHEX(REPLACE('33333333-3333-3333-3333-333333333333', '-', '')), 'LG전자', '고객 가치 창출', 'LG2024', NOW(), NOW());

-- ============================================
-- 2. 직급 (Ranks) 삽입
-- ============================================
INSERT IGNORE INTO ranks (rank_id, company_id, rank_name, level, created_at, last_modified_at)
VALUES
    -- SSAFY 직급
    (UNHEX(REPLACE('aaaa1111-1111-1111-1111-111111111111', '-', '')), UNHEX(REPLACE('11111111-1111-1111-1111-111111111111', '-', '')), '교육생', 1, NOW(), NOW()),
    (UNHEX(REPLACE('aaaa2222-2222-2222-2222-222222222222', '-', '')), UNHEX(REPLACE('11111111-1111-1111-1111-111111111111', '-', '')), '컨설턴트', 2, NOW(), NOW()),
    (UNHEX(REPLACE('aaaa3333-3333-3333-3333-333333333333', '-', '')), UNHEX(REPLACE('11111111-1111-1111-1111-111111111111', '-', '')), '프로', 3, NOW(), NOW()),
    -- 삼성전자 직급
    (UNHEX(REPLACE('bbbb1111-1111-1111-1111-111111111111', '-', '')), UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', '')), '사원', 1, NOW(), NOW()),
    (UNHEX(REPLACE('bbbb2222-2222-2222-2222-222222222222', '-', '')), UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', '')), '대리', 2, NOW(), NOW()),
    (UNHEX(REPLACE('bbbb3333-3333-3333-3333-333333333333', '-', '')), UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', '')), '과장', 3, NOW(), NOW()),
    (UNHEX(REPLACE('bbbb4444-4444-4444-4444-444444444444', '-', '')), UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', '')), '차장', 4, NOW(), NOW()),
    (UNHEX(REPLACE('bbbb5555-5555-5555-5555-555555555555', '-', '')), UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', '')), '부장', 5, NOW(), NOW());

-- ============================================
-- 3. 사용자 (Users) 삽입
-- 비밀번호: password123
-- role: SERVICEADMIN, COMPANYADMIN, USER
-- ============================================
INSERT IGNORE INTO users (user_id, email, password, name, phone_number, birth, manner_temp, is_approved, company_id, role, rank_id, created_at, last_modified_at)
VALUES
    -- 시스템 관리자
    (UNHEX(REPLACE('00000000-0000-0000-0000-000000000001', '-', '')), 'admin@protalkcol.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mrq4NU6dmNJG5E9WsVZjbPGR8nLrIHy', '시스템관리자', '010-0000-0001', '19900101', 36.5, b'1', NULL, 'SERVICEADMIN', NULL, NOW(), NOW()),

    -- SSAFY 기업 관리자
    (UNHEX(REPLACE('10000000-0000-0000-0000-000000000001', '-', '')), 'ssafy.admin@ssafy.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mrq4NU6dmNJG5E9WsVZjbPGR8nLrIHy', 'SSAFY관리자', '010-1111-0001', '19850315', 36.5, b'1', UNHEX(REPLACE('11111111-1111-1111-1111-111111111111', '-', '')), 'COMPANYADMIN', NULL, NOW(), NOW()),

    -- SSAFY 일반 사용자
    (UNHEX(REPLACE('10000000-0000-0000-0000-000000000002', '-', '')), 'kim.ssafy@ssafy.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mrq4NU6dmNJG5E9WsVZjbPGR8nLrIHy', '김싸피', '010-1111-0002', '19980520', 42.5, b'1', UNHEX(REPLACE('11111111-1111-1111-1111-111111111111', '-', '')), 'USER', UNHEX(REPLACE('aaaa1111-1111-1111-1111-111111111111', '-', '')), NOW(), NOW()),
    (UNHEX(REPLACE('10000000-0000-0000-0000-000000000003', '-', '')), 'lee.ssafy@ssafy.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mrq4NU6dmNJG5E9WsVZjbPGR8nLrIHy', '이싸피', '010-1111-0003', '19970810', 38.0, b'1', UNHEX(REPLACE('11111111-1111-1111-1111-111111111111', '-', '')), 'USER', UNHEX(REPLACE('aaaa1111-1111-1111-1111-111111111111', '-', '')), NOW(), NOW()),
    (UNHEX(REPLACE('10000000-0000-0000-0000-000000000004', '-', '')), 'park.ssafy@ssafy.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mrq4NU6dmNJG5E9WsVZjbPGR8nLrIHy', '박싸피', '010-1111-0004', '19990228', 35.5, b'1', UNHEX(REPLACE('11111111-1111-1111-1111-111111111111', '-', '')), 'USER', UNHEX(REPLACE('aaaa1111-1111-1111-1111-111111111111', '-', '')), NOW(), NOW()),
    (UNHEX(REPLACE('10000000-0000-0000-0000-000000000005', '-', '')), 'choi.ssafy@ssafy.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mrq4NU6dmNJG5E9WsVZjbPGR8nLrIHy', '최싸피', '010-1111-0005', '19961105', 45.0, b'1', UNHEX(REPLACE('11111111-1111-1111-1111-111111111111', '-', '')), 'USER', UNHEX(REPLACE('aaaa2222-2222-2222-2222-222222222222', '-', '')), NOW(), NOW()),
    (UNHEX(REPLACE('10000000-0000-0000-0000-000000000006', '-', '')), 'jung.ssafy@ssafy.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mrq4NU6dmNJG5E9WsVZjbPGR8nLrIHy', '정싸피', '010-1111-0006', '20000715', 40.0, b'1', UNHEX(REPLACE('11111111-1111-1111-1111-111111111111', '-', '')), 'USER', UNHEX(REPLACE('aaaa1111-1111-1111-1111-111111111111', '-', '')), NOW(), NOW()),

    -- 삼성전자 기업 관리자
    (UNHEX(REPLACE('20000000-0000-0000-0000-000000000001', '-', '')), 'samsung.admin@samsung.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mrq4NU6dmNJG5E9WsVZjbPGR8nLrIHy', '삼성관리자', '010-2222-0001', '19800101', 36.5, b'1', UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', '')), 'COMPANYADMIN', NULL, NOW(), NOW()),

    -- 삼성전자 일반 사용자
    (UNHEX(REPLACE('20000000-0000-0000-0000-000000000002', '-', '')), 'hong.samsung@samsung.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mrq4NU6dmNJG5E9WsVZjbPGR8nLrIHy', '홍길동', '010-2222-0002', '19950320', 50.0, b'1', UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', '')), 'USER', UNHEX(REPLACE('bbbb2222-2222-2222-2222-222222222222', '-', '')), NOW(), NOW()),
    (UNHEX(REPLACE('20000000-0000-0000-0000-000000000003', '-', '')), 'shin.samsung@samsung.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mrq4NU6dmNJG5E9WsVZjbPGR8nLrIHy', '신사임당', '010-2222-0003', '19920615', 55.0, b'1', UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', '')), 'USER', UNHEX(REPLACE('bbbb3333-3333-3333-3333-333333333333', '-', '')), NOW(), NOW());

-- ============================================
-- 4. 시뮬레이션 시나리오 (Scenarios) 삽입
-- ============================================
INSERT IGNORE INTO simul_scenarios (scenario_id, title, description, category, channel, created_at, last_modified_at)
VALUES
    -- 신입사원 시나리오
    (UNHEX(REPLACE('55555555-5555-5555-5555-555555555551', '-', '')), '상사에게 휴가 요청 메일', '팀장님께 연차 휴가를 요청하는 공식 메일을 작성하세요. 휴가 사유와 기간을 명확히 전달해야 합니다.', 'NEW_EMPLOYEE', 'MAIL', NOW(), NOW()),
    (UNHEX(REPLACE('55555555-5555-5555-5555-555555555552', '-', '')), '프로젝트 진행 상황 보고', '진행 중인 프로젝트의 현재 상태를 상사에게 보고하는 메일을 작성하세요. 진행률, 이슈, 다음 단계를 포함해야 합니다.', 'NEW_EMPLOYEE', 'MAIL', NOW(), NOW()),
    (UNHEX(REPLACE('55555555-5555-5555-5555-555555555553', '-', '')), '회의 참석 요청', '팀 회의에 부서 동료들을 초대하는 메일을 작성하세요. 회의 목적, 일시, 장소를 명확히 안내해야 합니다.', 'NEW_EMPLOYEE', 'MAIL', NOW(), NOW()),

    -- 학생 시나리오
    (UNHEX(REPLACE('55555555-5555-5555-5555-555555555554', '-', '')), '교수님께 과제 제출 연장 요청', '과제 제출 기한 연장을 교수님께 정중하게 요청하는 메일을 작성하세요.', 'STUDENT', 'MAIL', NOW(), NOW()),
    (UNHEX(REPLACE('55555555-5555-5555-5555-555555555555', '-', '')), '취업 추천서 요청', '취업을 위해 교수님께 추천서를 요청하는 메일을 작성하세요.', 'STUDENT', 'MAIL', NOW(), NOW()),

    -- 기업 시나리오
    (UNHEX(REPLACE('55555555-5555-5555-5555-555555555556', '-', '')), '거래처 미팅 요청', '새로운 비즈니스 협력을 위해 거래처에 미팅을 요청하는 메일을 작성하세요.', 'COMPANY', 'MAIL', NOW(), NOW()),
    (UNHEX(REPLACE('55555555-5555-5555-5555-555555555557', '-', '')), '클라이언트 불만 대응', '서비스에 불만을 제기한 클라이언트에게 사과하고 해결책을 제시하는 메일을 작성하세요.', 'COMPANY', 'MAIL', NOW(), NOW());

-- ============================================
-- 5. 시나리오 요구사항 (Scenario Requirements) 삽입
-- ============================================
INSERT IGNORE INTO simul_scenario_requirements (requirement_id, scenario_scenario_id, require_attachment, min_attachment_count, require_deadline, deadline_type, deadline_description, require_recipient_role, min_recipient_rank, require_subject, subject_hint, require_greeting, require_closing, difficulty_level, target_mode, is_valid, created_at, last_modified_at)
VALUES
    (1, UNHEX(REPLACE('55555555-5555-5555-5555-555555555551', '-', '')), b'0', NULL, b'1', 'DATE', '휴가 시작일 및 종료일 명시', b'1', 3, b'1', '휴가 신청의 건', b'1', b'1', 'EASY', NULL, b'1', NOW(), NOW()),
    (2, UNHEX(REPLACE('55555555-5555-5555-5555-555555555552', '-', '')), b'1', 1, b'1', 'DATE', '보고 마감일', b'1', 3, b'1', '[주간보고] 프로젝트명 진행현황', b'1', b'1', 'MEDIUM', NULL, b'1', NOW(), NOW()),
    (3, UNHEX(REPLACE('55555555-5555-5555-5555-555555555553', '-', '')), b'0', NULL, b'1', 'DATETIME', '회의 일시', b'0', NULL, b'1', '회의 참석 요청', b'1', b'1', 'EASY', NULL, b'1', NOW(), NOW()),
    (4, UNHEX(REPLACE('55555555-5555-5555-5555-555555555554', '-', '')), b'0', NULL, b'1', 'DATE', '연장 희망 기한', b'1', 1, b'1', '과제 기한 연장 요청드립니다', b'1', b'1', 'EASY', NULL, b'1', NOW(), NOW()),
    (5, UNHEX(REPLACE('55555555-5555-5555-5555-555555555555', '-', '')), b'1', 1, b'1', 'DATE', '추천서 제출 기한', b'1', 1, b'1', '취업 추천서 부탁드립니다', b'1', b'1', 'MEDIUM', NULL, b'1', NOW(), NOW()),
    (6, UNHEX(REPLACE('55555555-5555-5555-5555-555555555556', '-', '')), b'1', 1, b'0', NULL, NULL, b'1', 3, b'1', '비즈니스 협력 미팅 요청', b'1', b'1', 'HARD', NULL, b'1', NOW(), NOW()),
    (7, UNHEX(REPLACE('55555555-5555-5555-5555-555555555557', '-', '')), b'0', NULL, b'1', 'RELATIVE', '24시간 이내 답변', b'1', 2, b'1', 'RE: 서비스 관련 문의 답변드립니다', b'1', b'1', 'HARD', NULL, b'1', NOW(), NOW());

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

-- ============================================
-- 7. 단어장 (Decks) 삽입
-- deck_type: OFFICIAL, SHARED, PRIVATE
-- ============================================
INSERT IGNORE INTO decks (deck_id, deck_title, deck_type, deck_version, deck_req_study_count, words_count, owner_user_id, owner_company_id, created_at, last_modified_at)
VALUES
    -- 공식 단어장 (모든 사용자가 사용 가능)
    (UNHEX(REPLACE('dddd1111-1111-1111-1111-111111111111', '-', '')), '비즈니스 기본 용어', 'OFFICIAL', 1, 5, 10, NULL, NULL, NOW(), NOW()),
    (UNHEX(REPLACE('dddd2222-2222-2222-2222-222222222222', '-', '')), '이메일 작성 필수 용어', 'OFFICIAL', 1, 5, 5, NULL, NULL, NOW(), NOW()),
    (UNHEX(REPLACE('dddd3333-3333-3333-3333-333333333333', '-', '')), '비즈니스 매너 표현', 'OFFICIAL', 1, 5, 5, NULL, NULL, NOW(), NOW()),

    -- SSAFY 회사 공유 단어장
    (UNHEX(REPLACE('dddd4444-4444-4444-4444-444444444444', '-', '')), 'SSAFY 필수 용어', 'SHARED', 1, 10, 10, NULL, UNHEX(REPLACE('11111111-1111-1111-1111-111111111111', '-', '')), NOW(), NOW()),

    -- 삼성전자 회사 공유 단어장
    (UNHEX(REPLACE('dddd5555-5555-5555-5555-555555555555', '-', '')), '삼성전자 비즈니스 용어', 'SHARED', 1, 10, 10, NULL, UNHEX(REPLACE('22222222-2222-2222-2222-222222222222', '-', '')), NOW(), NOW()),

    -- 개인 단어장 (김싸피)
    (UNHEX(REPLACE('dddd6666-6666-6666-6666-666666666666', '-', '')), '내가 정리한 용어', 'PRIVATE', 1, 5, 5, UNHEX(REPLACE('10000000-0000-0000-0000-000000000002', '-', '')), NULL, NOW(), NOW());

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
    (20, UNHEX(REPLACE('dddd3333-3333-3333-3333-333333333333', '-', '')), 20, NOW(), NOW()),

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

    -- 개인 단어장 (16-20번 단어)
    (41, UNHEX(REPLACE('dddd6666-6666-6666-6666-666666666666', '-', '')), 16, NOW(), NOW()),
    (42, UNHEX(REPLACE('dddd6666-6666-6666-6666-666666666666', '-', '')), 17, NOW(), NOW()),
    (43, UNHEX(REPLACE('dddd6666-6666-6666-6666-666666666666', '-', '')), 18, NOW(), NOW()),
    (44, UNHEX(REPLACE('dddd6666-6666-6666-6666-666666666666', '-', '')), 19, NOW(), NOW()),
    (45, UNHEX(REPLACE('dddd6666-6666-6666-6666-666666666666', '-', '')), 20, NOW(), NOW());
