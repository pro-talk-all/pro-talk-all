import React, { useState } from 'react';
import { Mail, KeyRound, AlertCircle } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

// ============================================
// TypeScript 타입 정의
// ============================================

/**
 * 로그인 API 응답 타입
 * - success: API 호출 성공 여부
 * - data: 성공 시 반환되는 데이터 (토큰 정보 포함)
 * - error: 실패 시 반환되는 에러 정보
 */
interface LoginResponse {
    success: boolean;
    data: {
        code: string;          // 응답 코드 (예: "SUCCESS")
        message: string;       // 응답 메시지 (예: "로그인에 성공했습니다.")
        access_token: string;  // JWT 액세스 토큰
        token_type: string;    // 토큰 타입 (예: "Bearer")
        expires_in: number;    // 토큰 만료 시간 (초 단위)
    } | null;
    error: {
        code: string;          // 에러 코드 (예: "Unauthorized")
        message: string;       // 에러 메시지
        status: number;        // HTTP 상태 코드
    } | null;
}

// ============================================
// Login 컴포넌트
// ============================================

const Login: React.FC = () => {
    // -----------------------------------------
    // React Router Hooks
    // -----------------------------------------
    /**
     * useNavigate: 프로그래밍 방식으로 페이지 이동
     * - 로그인 성공 후 다른 페이지로 이동할 때 사용
     */
    const navigate = useNavigate();

    /**
     * useLocation: 현재 URL 정보 가져오기
     * - location.state.from: 로그인 전에 접근하려던 페이지 경로
     * - 로그인 성공 후 원래 가려던 페이지로 돌아가기 위해 사용
     */
    const location = useLocation();

    // -----------------------------------------
    // 상태 관리 (State)
    // -----------------------------------------
    // 이메일 입력값
    const [email, setEmail] = useState('');
    // 비밀번호 입력값
    const [password, setPassword] = useState('');
    // 에러 메시지 (null이면 에러 없음)
    const [error, setError] = useState<string | null>(null);
    // 로딩 중 여부 (API 호출 중일 때 true)
    const [isLoading, setIsLoading] = useState(false);

    // -----------------------------------------
    // 폼 제출 핸들러
    // -----------------------------------------
    /**
     * 로그인 버튼 클릭 시 실행되는 함수
     * 1. 폼 기본 동작(페이지 새로고침) 방지
     * 2. 입력값 유효성 검사
     * 3. API 호출
     * 4. 성공/실패 처리
     */
    const handleSubmit = async (e: React.FormEvent) => {
        // 폼 제출 시 페이지 새로고침 방지
        // React에서 폼을 처리할 때 필수적으로 사용
        e.preventDefault();

        // 이전 에러 메시지 초기화
        // 새로운 로그인 시도 시 이전 에러가 남아있지 않도록 함
        setError(null);

        // ----- 유효성 검사 -----
        // 이메일 필수 입력 체크
        if (!email.trim()) {
            setError('이메일을 입력해 주세요.');
            return;  // 함수 종료 (API 호출하지 않음)
        }

        // 비밀번호 필수 입력 체크
        if (!password.trim()) {
            setError('비밀번호를 입력해 주세요.');
            return;  // 함수 종료 (API 호출하지 않음)
        }

        // 로딩 상태 시작
        // 버튼을 비활성화하고 "로그인 중..." 텍스트 표시
        setIsLoading(true);

        try {
            // ----- API 호출 -----
            // axios.post<LoginResponse>: 응답 타입을 LoginResponse로 지정
            const response = await axios.post<LoginResponse>(
                '/api/auth/login',      // API 엔드포인트
                { email, password },    // 요청 Body (이메일, 비밀번호)
                {
                    headers: {
                        'Content-Type': 'application/json',  // JSON 형식으로 전송
                    },
                }
            );

            // ----- 로그인 성공 처리 -----
            if (response.data.success && response.data.data) {
                // 1. 액세스 토큰을 localStorage에 저장
                // 이후 API 호출 시 Authorization 헤더에 사용
                localStorage.setItem('accessToken', response.data.data.access_token);

                // 2. 페이지 이동
                // location.state.from: 로그인 전에 접근하려던 페이지
                // 없으면 홈('/')으로 이동
                const from = (location.state as { from?: string })?.from || '/';

                // navigate(경로, { replace: true })
                // replace: true → 현재 페이지를 히스토리에서 대체
                // 뒤로가기 시 로그인 페이지가 아닌 이전 페이지로 이동
                navigate(from, { replace: true });
            }
        } catch (err) {
            // ----- 에러 처리 -----
            // axios 에러이고 서버 응답이 있는 경우
            if (axios.isAxiosError(err) && err.response) {
                const status = err.response.status;
                const errorData = err.response.data as LoginResponse;

                // HTTP 상태 코드별 에러 메시지 설정
                if (status === 400) {
                    // Bad Request: 필수값 누락
                    setError('필수 입력값이 누락되었습니다.');
                } else if (status === 401) {
                    // Unauthorized: 이메일 또는 비밀번호 불일치
                    setError('이메일 또는 비밀번호가 일치하지 않습니다.');
                } else if (status === 403) {
                    // Forbidden: 승인되지 않은 계정 (is_approved = false)
                    setError('승인되지 않은 계정입니다. 관리자에게 문의해 주세요.');
                } else {
                    // 기타 에러: 서버에서 반환한 메시지 사용
                    setError(errorData?.error?.message || '로그인 중 오류가 발생했습니다.');
                }
            } else {
                // 네트워크 오류 등 서버 연결 실패
                setError('서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.');
            }
        } finally {
            // finally: try/catch 결과와 관계없이 항상 실행
            // 로딩 상태 종료
            setIsLoading(false);
        }
    };

    // -----------------------------------------
    // 컴포넌트 렌더링
    // -----------------------------------------
    return (
        // 전체 페이지 컨테이너 (배경색, 중앙 정렬)
        <div className="bg-background-light font-sans flex items-center justify-center min-h-screen">
            {/* 메인 콘텐츠 영역 (최대 너비 제한) */}
            <main className="w-full max-w-md p-6">
                {/* 로그인 카드 (흰색 배경, 둥근 모서리, 그림자) */}
                <div className="bg-card-light rounded-xl shadow-custom p-8 md:p-10">
                    {/* 페이지 타이틀 */}
                    <h1 className="text-3xl font-bold text-text-light mb-10 tracking-tight text-left">
                        로그인
                    </h1>

                    {/* 로그인 폼 */}
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {/* ===== 에러 메시지 표시 영역 ===== */}
                        {/* error가 null이 아닐 때만 표시 (조건부 렌더링) */}
                        {error && (
                            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                                {/* 경고 아이콘 */}
                                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                                {/* 에러 메시지 텍스트 */}
                                <span>{error}</span>
                            </div>
                        )}

                        {/* ===== 이메일 입력 필드 ===== */}
                        <div className="space-y-2">
                            <label className="block text-primary font-medium text-sm text-left" htmlFor="email">
                                이메일
                            </label>
                            <div className="relative">
                                {/* 입력 필드 왼쪽 아이콘 */}
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                                    <Mail className="h-5 w-5" />
                                </div>
                                {/* 이메일 입력 */}
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}  // 입력값 상태 업데이트
                                    placeholder="example@email.com"
                                    className="block w-full pl-11 pr-4 py-3.5 border-2 border-primary rounded-lg text-primary placeholder-primary/70 focus:ring-0 focus:border-primary bg-white text-sm"
                                />
                            </div>
                        </div>

                        {/* ===== 비밀번호 입력 필드 ===== */}
                        <div className="space-y-2 pt-2">
                            <label className="block text-text-light font-medium text-sm text-left" htmlFor="password">
                                비밀번호
                            </label>
                            <div className="relative">
                                {/* 입력 필드 왼쪽 아이콘 */}
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                                    <KeyRound className="h-5 w-5" />
                                </div>
                                {/* 비밀번호 입력 */}
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}  // 입력값 상태 업데이트
                                    placeholder="........"
                                    className="block w-full pl-11 pr-4 py-3.5 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white text-sm tracking-widest"
                                />
                            </div>
                        </div>

                        {/* ===== 로그인 버튼 ===== */}
                        <div className="pt-8 pb-4">
                            <button
                                type="submit"
                                disabled={isLoading}  // 로딩 중 버튼 비활성화
                                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-base font-medium text-white bg-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {/* 로딩 상태에 따라 버튼 텍스트 변경 */}
                                {isLoading ? '로그인 중...' : '로그인'}
                            </button>
                        </div>

                        {/* ===== 하단 링크 영역 ===== */}
                        {/* 아이디 찾기, 비밀번호 찾기, 회원가입 */}
                        <div className="flex items-center justify-center space-x-4 text-sm text-gray-500 pt-2">
                            {/* Link: React Router의 페이지 이동 컴포넌트 (a 태그 대체) */}
                            <Link to="/find-id" className="hover:text-primary transition-colors">아이디 찾기</Link>
                            {/* 구분선 */}
                            <span className="h-3 w-px bg-gray-300"></span>
                            <Link to="/find-password" className="hover:text-primary transition-colors">비밀번호 찾기</Link>
                            {/* 구분선 */}
                            <span className="h-3 w-px bg-gray-300"></span>
                            <Link to="/signup" className="hover:text-primary transition-colors">회원가입</Link>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default Login;
