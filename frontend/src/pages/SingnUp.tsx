import React, { useState } from 'react';
import { User, Building2, AlertCircle } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './SignUp.css';

// ============================================
// TypeScript 타입 정의
// ============================================

/**
 * 회원가입 API 응답 타입
 * 백엔드 ResponseDto 형식에 맞춤
 * - code: 응답 코드 (성공: "SUCCESS", 에러: 에러코드)
 * - message: 응답 메시지
 * - data: 반환 데이터 (회원가입은 null)
 */
interface SignUpResponse {
    code: string;      // 응답 코드 (예: "SUCCESS", "DUPLICATE_EMAIL")
    message: string;   // 응답 메시지
    data: unknown;     // 회원가입 시 null
}

// ============================================
// SignUp 컴포넌트
// ============================================

export default function SignUp() {
    // -----------------------------------------
    // React Router Hooks
    // -----------------------------------------
    // useNavigate: 프로그래밍 방식으로 페이지 이동할 때 사용
    const navigate = useNavigate();

    // -----------------------------------------
    // 폼 입력값 상태 (Form State)
    // -----------------------------------------
    // 회원 유형: 'individual'(일반회원) 또는 'corporate'(기업회원)
    const [memberType, setMemberType] = useState<'individual' | 'corporate'>('individual');
    // 이름 입력값
    const [name, setName] = useState('');
    // 전화번호 입력값
    const [phoneNumber, setPhoneNumber] = useState('');
    // 이메일 입력값
    const [email, setEmail] = useState('');
    // 비밀번호 입력값
    const [password, setPassword] = useState('');
    // 비밀번호 확인 입력값
    const [passwordConfirm, setPasswordConfirm] = useState('');
    // 생년월일 입력값 (YYYY-MM-DD 형식)
    const [birth, setBirth] = useState('');
    // 기업명 입력값 (기업회원 전용)
    const [companyName, setCompanyName] = useState('');
    // 직급 입력값 (기업회원 전용, 선택사항)
    const [rankName, setRankName] = useState('');

    // -----------------------------------------
    // 이메일 인증 상태 (Email Verification State)
    // -----------------------------------------
    // 인증번호 입력값
    const [verificationCode, setVerificationCode] = useState('');
    // 인증번호 발송 완료 여부
    const [isEmailSent, setIsEmailSent] = useState(false);
    // 이메일 인증 완료 여부
    const [isEmailVerified, setIsEmailVerified] = useState(false);
    // 인증번호 발송 중 여부
    const [isSendingCode, setIsSendingCode] = useState(false);
    // 인증번호 확인 중 여부
    const [isVerifyingCode, setIsVerifyingCode] = useState(false);

    // -----------------------------------------
    // UI 상태 (UI State)
    // -----------------------------------------
    // 에러 메시지 (null이면 에러 없음)
    const [error, setError] = useState<string | null>(null);
    // 성공 메시지 (null이면 메시지 없음)
    const [success, setSuccess] = useState<string | null>(null);
    // 로딩 중 여부 (API 호출 중일 때 true)
    const [isLoading, setIsLoading] = useState(false);

    // -----------------------------------------
    // 유효성 검사 정규식 패턴
    // -----------------------------------------
    // 이메일 형식: example@domain.com
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // -----------------------------------------
    // 이메일 인증번호 발송 핸들러 (테스트용 Mock)
    // -----------------------------------------
    const handleSendVerificationCode = async () => {
        setError(null);
        setSuccess(null);

        if (!email.trim()) {
            setError('이메일을 입력해 주세요.');
            return;
        }

        if (!emailPattern.test(email)) {
            setError('올바른 이메일 형식을 입력해 주세요.');
            return;
        }

        setIsSendingCode(true);

        // TODO: 실제 API 연동 시 아래 주석 해제
        // try {
        //     await axios.post('/api/v1/mail/send', { email });
        //     setIsEmailSent(true);
        //     setSuccess('인증번호가 발송되었습니다. 이메일을 확인해 주세요.');
        // } catch (err) {
        //     if (axios.isAxiosError(err) && err.response) {
        //         setError(err.response.data?.message || '인증번호 발송에 실패했습니다.');
        //     } else {
        //         setError('서버에 연결할 수 없습니다.');
        //     }
        // } finally {
        //     setIsSendingCode(false);
        // }

        // 테스트용 Mock 처리
        setTimeout(() => {
            setIsEmailSent(true);
            setSuccess('(테스트) 인증번호가 발송되었습니다. 아무 숫자나 입력하세요.');
            setIsSendingCode(false);
        }, 500);
    };

    // -----------------------------------------
    // 이메일 인증번호 확인 핸들러 (테스트용 Mock)
    // -----------------------------------------
    const handleVerifyCode = async () => {
        setError(null);
        setSuccess(null);

        if (!verificationCode.trim()) {
            setError('인증번호를 입력해 주세요.');
            return;
        }

        setIsVerifyingCode(true);

        // TODO: 실제 API 연동 시 아래 주석 해제
        // try {
        //     await axios.post('/api/v1/mail/verify', { email, verificationCode });
        //     setIsEmailVerified(true);
        //     setSuccess('이메일 인증이 완료되었습니다.');
        // } catch (err) {
        //     if (axios.isAxiosError(err) && err.response) {
        //         setError(err.response.data?.message || '인증번호가 일치하지 않습니다.');
        //     } else {
        //         setError('서버에 연결할 수 없습니다.');
        //     }
        // } finally {
        //     setIsVerifyingCode(false);
        // }

        // 테스트용 Mock 처리
        setTimeout(() => {
            setIsEmailVerified(true);
            setSuccess('(테스트) 이메일 인증이 완료되었습니다.');
            setIsVerifyingCode(false);
        }, 500);
    };

    // -----------------------------------------
    // 폼 제출 핸들러
    // -----------------------------------------
    /**
     * 회원가입 버튼 클릭 시 실행
     * 1. 폼 유효성 검사
     * 2. API 호출
     * 3. 성공/실패 처리
     */
    const handleSubmit = async (e: React.FormEvent) => {
        // 폼 제출 시 페이지 새로고침 방지
        e.preventDefault();

        // 이전 에러 메시지 초기화
        setError(null);

        // ----- 유효성 검사 시작 -----

        // 이름 필수 체크
        if (!name.trim()) {
            setError('이름을 입력해 주세요.');
            return;
        }

        // 전화번호 필수 체크
        if (!phoneNumber.trim()) {
            setError('전화번호를 입력해 주세요.');
            return;
        }

        // 이메일 필수 체크
        if (!email.trim()) {
            setError('이메일을 입력해 주세요.');
            return;
        }

        // 이메일 형식 체크
        if (!emailPattern.test(email)) {
            setError('올바른 이메일 형식을 입력해 주세요.');
            return;
        }

        // 비밀번호 필수 체크
        if (!password.trim()) {
            setError('비밀번호를 입력해 주세요.');
            return;
        }

        // 비밀번호 복잡도 체크 (개별 검증 방식)
        if (password.length < 8) {
            setError('비밀번호는 8자 이상이어야 합니다.');
            return;
        }
        if (!/[a-z]/.test(password)) {
            setError('비밀번호에 영문 소문자를 포함해야 합니다.');
            return;
        }
        if (!/[A-Z]/.test(password)) {
            setError('비밀번호에 영문 대문자를 포함해야 합니다.');
            return;
        }
        if (!/[0-9]/.test(password)) {
            setError('비밀번호에 숫자를 포함해야 합니다.');
            return;
        }
        if (!/[^a-zA-Z0-9]/.test(password)) {
            setError('비밀번호에 특수문자를 포함해야 합니다.');
            return;
        }

        // 비밀번호 일치 체크
        if (password !== passwordConfirm) {
            setError('비밀번호가 일치하지 않습니다.');
            return;
        }

        // 생년월일 필수 체크
        if (!birth.trim()) {
            setError('생년월일을 입력해 주세요.');
            return;
        }

        // 기업회원일 경우 기업명 필수 체크
        if (memberType === 'corporate' && !companyName.trim()) {
            setError('기업명을 입력해 주세요.');
            return;
        }

        // ----- 유효성 검사 끝 -----

        // 로딩 상태 시작 (버튼 비활성화)
        setIsLoading(true);

        try {
            // API 요청 Body 구성
            const requestBody: Record<string, string> = {
                name,                                    // 이름
                email,                                   // 이메일
                password,                                // 비밀번호
                phoneNumber: phoneNumber.replace(/-/g, ''), // 전화번호 (하이픈 제거)
                birth: birth.replace(/-/g, ''),          // 생년월일 (하이픈 제거)
            };

            // 기업회원인 경우 추가 정보 포함
            if (memberType === 'corporate') {
                if (companyName) requestBody.companyName = companyName;
                if (rankName) requestBody.rankName = rankName;
            }

            // 회원가입 API 호출
            const response = await axios.post<SignUpResponse>(
                '/api/v1/auth/signup',
                requestBody,
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            // 회원가입 성공 처리 (code가 "SUCCESS"이면 성공)
            if (response.data.code === 'SUCCESS') {
                // 성공 알림 표시
                alert('회원가입이 완료되었습니다. 로그인 페이지로 이동합니다.');
                // 로그인 페이지로 이동
                navigate('/login');
            }
        } catch (err) {
            // ----- 에러 처리 -----
            if (axios.isAxiosError(err) && err.response) {
                const status = err.response.status;
                const errorData = err.response.data as SignUpResponse;

                // HTTP 상태 코드별 에러 메시지
                if (status === 400) {
                    // Bad Request: 필수값 누락 또는 형식 오류
                    setError(errorData?.message || '필수 입력값이 누락되었거나 형식이 올바르지 않습니다.');
                } else if (status === 404) {
                    // Not Found: 존재하지 않는 기업 또는 직급
                    setError(errorData?.message || '존재하지 않는 기업 또는 직급입니다.');
                } else if (status === 409) {
                    // Conflict: 이미 존재하는 이메일
                    setError(errorData?.message || '이미 가입된 이메일입니다.');
                } else {
                    // 기타 에러: 서버에서 반환한 메시지 사용
                    setError(errorData?.message || '회원가입 중 오류가 발생했습니다.');
                }
            } else {
                // 네트워크 오류 등 서버 연결 실패
                setError('서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.');
            }
        } finally {
            // 로딩 상태 종료 (성공/실패 관계없이 항상 실행)
            setIsLoading(false);
        }
    };

    // -----------------------------------------
    // 컴포넌트 렌더링
    // -----------------------------------------
    return (
        <div className="signup-page-wrapper bg-background-light font-sans">
            <main className="signup-card bg-card-light w-full max-w-[480px] rounded-xl shadow-custom border border-gray-100">
                {/* 페이지 타이틀 */}
                <h1 className="signup-title text-3xl font-bold text-text-light tracking-tight text-left">
                    회원가입
                </h1>

                <form className="signup-form" onSubmit={handleSubmit}>
                    {/* ===== 에러 메시지 표시 영역 ===== */}
                    {error && (
                        <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                            <AlertCircle className="h-5 w-5 flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    {/* ===== 회원 유형 선택 ===== */}
                    <div className="space-y-2">
                        <label className="block text-base font-medium text-gray-800 text-left">회원 유형</label>
                        <div className="grid grid-cols-2 gap-4">
                            {/* 일반회원 라디오 버튼 */}
                            <div className="relative cursor-pointer">
                                <input
                                    type="radio"
                                    id="type_individual"
                                    name="member_type"
                                    className="peer sr-only"  // 화면에서 숨기고 label로 스타일링
                                    checked={memberType === 'individual'}
                                    onChange={() => setMemberType('individual')}
                                />
                                <label
                                    htmlFor="type_individual"
                                    className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${memberType === 'individual'
                                        ? 'border-primary bg-primary shadow-md'   // 선택됨
                                        : 'border-gray-300 bg-white hover:bg-gray-50'  // 선택 안됨
                                        }`}
                                >
                                    <div className={`p-1.5 rounded ${memberType === 'individual' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                        <User className="h-5 w-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className={`text-sm font-bold ${memberType === 'individual' ? 'text-white' : 'text-gray-900'}`}>
                                            일반회원
                                        </span>
                                        <span className={`text-xs ${memberType === 'individual' ? 'text-blue-100' : 'text-gray-500'}`}>
                                            개인 사용자
                                        </span>
                                    </div>
                                </label>
                            </div>

                            {/* 기업회원 라디오 버튼 */}
                            <div className="relative cursor-pointer">
                                <input
                                    type="radio"
                                    id="type_corporate"
                                    name="member_type"
                                    className="peer sr-only"
                                    checked={memberType === 'corporate'}
                                    onChange={() => setMemberType('corporate')}
                                />
                                <label
                                    htmlFor="type_corporate"
                                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${memberType === 'corporate'
                                        ? 'border-primary bg-primary shadow-md'
                                        : 'border-gray-300 bg-white hover:bg-gray-50'
                                        }`}
                                >
                                    <div className={`p-1.5 rounded ${memberType === 'corporate' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                        <Building2 className="h-5 w-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className={`text-sm font-bold ${memberType === 'corporate' ? 'text-white' : 'text-gray-900'}`}>
                                            기업회원
                                        </span>
                                        <span className={`text-xs ${memberType === 'corporate' ? 'text-blue-100' : 'text-gray-500'}`}>
                                            단체 교육
                                        </span>
                                    </div>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* ===== 이름 입력 필드 ===== */}
                    <div className="space-y-2">
                        <label className="block text-base font-medium text-gray-800 text-left" htmlFor="name">
                            이름
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}  // 입력값 상태 업데이트
                            placeholder="홍길동"
                            className="w-full px-4 py-3.5 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none"
                        />
                    </div>

                    {/* ===== 생년월일 입력 필드 ===== */}
                    <div className="space-y-2">
                        <label className="block text-base font-medium text-gray-800 text-left" htmlFor="birth">
                            생년월일
                        </label>
                        <input
                            id="birth"
                            name="birth"
                            type="date"  // 날짜 선택기 사용
                            value={birth}
                            onChange={(e) => setBirth(e.target.value)}
                            className="w-full px-4 py-3.5 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none"
                        />
                    </div>

                    {/* ===== 전화번호 입력 필드 ===== */}
                    <div className="space-y-2">
                        <label className="block text-base font-medium text-gray-800 text-left" htmlFor="phone">
                            전화번호
                        </label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            placeholder="010-0000-0000"
                            className="w-full px-4 py-3.5 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none"
                        />
                    </div>

                    {/* ===== 이메일 입력 필드 (인증 버튼 포함) ===== */}
                    <div className="space-y-2">
                        <label className="block text-base font-medium text-gray-800 text-left" htmlFor="email">
                            이메일
                        </label>
                        <div className="flex gap-2">
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    // 이메일 변경 시 인증 상태 초기화
                                    setIsEmailSent(false);
                                    setIsEmailVerified(false);
                                    setVerificationCode('');
                                }}
                                placeholder="example@email.com"
                                disabled={isEmailVerified}
                                className="flex-1 px-4 py-3.5 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none disabled:bg-gray-100"
                            />
                            <button
                                type="button"
                                onClick={handleSendVerificationCode}
                                disabled={isSendingCode || isEmailVerified}
                                className="px-4 py-3.5 bg-primary text-white font-medium rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                            >
                                {isSendingCode ? '발송 중...' : isEmailVerified ? '인증완료' : '인증요청'}
                            </button>
                        </div>
                    </div>

                    {/* ===== 인증번호 입력 필드 (이메일 발송 후 표시) ===== */}
                    {isEmailSent && !isEmailVerified && (
                        <div className="space-y-2">
                            <label className="block text-base font-medium text-gray-800 text-left" htmlFor="verification_code">
                                인증번호
                            </label>
                            <div className="flex gap-2">
                                <input
                                    id="verification_code"
                                    name="verification_code"
                                    type="text"
                                    value={verificationCode}
                                    onChange={(e) => setVerificationCode(e.target.value)}
                                    placeholder="인증번호 6자리"
                                    className="flex-1 px-4 py-3.5 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={handleVerifyCode}
                                    disabled={isVerifyingCode}
                                    className="px-4 py-3.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                                >
                                    {isVerifyingCode ? '확인 중...' : '확인'}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* ===== 성공 메시지 표시 ===== */}
                    {success && (
                        <div className="flex items-center gap-2 p-3 rounded-lg bg-green-50 border border-green-200 text-green-600 text-sm">
                            <span>{success}</span>
                        </div>
                    )}

                    {/* ===== 비밀번호 입력 필드 ===== */}
                    <div className="space-y-2">
                        <label className="block text-base font-medium text-gray-800 text-left" htmlFor="password">
                            비밀번호
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="········"
                            className="w-full px-4 py-3.5 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none tracking-widest"
                        />
                        {/* 비밀번호 규칙 안내 */}
                        <p className="text-xs text-gray-500">8자 이상, 영문 대/소문자, 숫자, 특수문자 포함</p>
                    </div>

                    {/* ===== 비밀번호 확인 입력 필드 ===== */}
                    <div className="space-y-2">
                        <label className="block text-base font-medium text-gray-800 text-left" htmlFor="password_confirm">
                            비밀번호 확인
                        </label>
                        <input
                            id="password_confirm"
                            name="password_confirm"
                            type="password"
                            value={passwordConfirm}
                            onChange={(e) => setPasswordConfirm(e.target.value)}
                            placeholder="········"
                            className="w-full px-4 py-3.5 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none tracking-widest"
                        />
                    </div>

                    {/* ===== 기업회원 전용 필드 (조건부 렌더링) ===== */}
                    {memberType === 'corporate' && (
                        <>
                            {/* 기업명 입력 필드 */}
                            <div className="space-y-2">
                                <label className="block text-base font-medium text-gray-800 text-left" htmlFor="company_name">
                                    기업명
                                </label>
                                <input
                                    id="company_name"
                                    name="company_name"
                                    type="text"
                                    value={companyName}
                                    onChange={(e) => setCompanyName(e.target.value)}
                                    placeholder="기업명을 입력해 주세요"
                                    className="w-full px-4 py-3.5 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none"
                                />
                            </div>

                            {/* 직급 입력 필드 (선택사항) */}
                            <div className="space-y-2">
                                <label className="block text-base font-medium text-gray-800 text-left" htmlFor="rank_name">
                                    직급 (선택)
                                </label>
                                <input
                                    id="rank_name"
                                    name="rank_name"
                                    type="text"
                                    value={rankName}
                                    onChange={(e) => setRankName(e.target.value)}
                                    placeholder="직급을 입력해 주세요"
                                    className="w-full px-4 py-3.5 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none"
                                />
                            </div>
                        </>
                    )}

                    {/* ===== 회원가입 버튼 ===== */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isLoading}  // 로딩 중 비활성화
                            className="w-full bg-primary hover:bg-blue-600 text-white font-bold text-lg py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {/* 로딩 상태에 따라 텍스트 변경 */}
                            {isLoading ? '가입 처리 중...' : '회원가입'}
                        </button>
                    </div>

                    {/* ===== 로그인 페이지 링크 ===== */}
                    <div className="text-center pt-2">
                        <span className="text-sm text-gray-500">이미 계정이 있으신가요? </span>
                        <Link to="/login" className="text-sm text-primary hover:underline font-medium">
                            로그인
                        </Link>
                    </div>
                </form>
            </main>
        </div>
    );
};
