import React, { useEffect, useMemo, useState } from 'react';
import { User, Building2, AlertCircle } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import api from "@/shared/api/axiosInstance";
import axios from 'axios';
import { toast } from 'sonner';
import './SignUp.css';
import { Header } from "@shared/ui/layout";
import { companyApi } from '@/features/company/api/companyApi';
import type { CompanyDto } from '@/features/company/types/company.types';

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
    // 기업 목록 (자동완성용)
    const [companies, setCompanies] = useState<CompanyDto[]>([]);
    const [isCompanyListLoading, setIsCompanyListLoading] = useState(false);
    const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);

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
    // 필드별 에러 메시지
    const [errors, setErrors] = useState({
        name: '',
        phoneNumber: '',
        email: '',
        password: '',
        passwordConfirm: '',
        birth: '',
        companyName: '',
    });

    // API 응답 에러 메시지
    const [apiError, setApiError] = useState<string | null>(null);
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
        setApiError(null);
        setSuccess(null);

        const newErrors = { ...errors };
        let hasError = false;

        if (!email.trim()) {
            newErrors.email = '이메일을 입력해 주세요.';
            hasError = true;
        } else if (!emailPattern.test(email)) {
            newErrors.email = '올바른 이메일 형식을 입력해 주세요.';
            hasError = true;
        } else {
            newErrors.email = '';
        }

        setErrors(newErrors);

        if (hasError) {
            return;
        }

        setIsSendingCode(true);

        // TODO: 실제 API 연동 시 아래 주석 해제
        // try {
        //     await api.post('/mail/send', { email });
        //     setIsEmailSent(true);
        //     setSuccess('인증번호가 발송되었습니다. 이메일을 확인해 주세요.');
        // } catch (err) {
        //     if (axios.isAxiosError(err) && err.response) {
        //         setApiError(err.response.data?.message || '인증번호 발송에 실패했습니다.');
        //     } else {
        //         setApiError('서버에 연결할 수 없습니다.');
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
        // 이 부분은 필드별 에러가 필요 없어 일단 유지합니다.
        // 필요 시 필드별 에러 처리를 추가할 수 있습니다.
        setApiError(null);
        setSuccess(null);

        if (!verificationCode.trim()) {
            setApiError('인증번호를 입력해 주세요.');
            return;
        }

        setIsVerifyingCode(true);

        // TODO: 실제 API 연동 시 아래 주석 해제
        // try {
        //     await api.post('/mail/verify', { email, verificationCode });
        //     setIsEmailVerified(true);
        //     setSuccess('이메일 인증이 완료되었습니다.');
        // } catch (err) {
        //     if (axios.isAxiosError(err) && err.response) {
        //         setApiError(err.response.data?.message || '인증번호가 일치하지 않습니다.');
        //     } else {
        //         setApiError('서버에 연결할 수 없습니다.');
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

    useEffect(() => {
        const fetchCompanies = async () => {
            if (memberType !== 'corporate') return;
            if (companies.length > 0) return;

            try {
                setIsCompanyListLoading(true);
                const response = await companyApi.getCompanies();
                setCompanies(response.companies ?? []);
            } catch (error) {
                console.error('기업 목록 조회 실패:', error);
            } finally {
                setIsCompanyListLoading(false);
            }
        };

        fetchCompanies();
    }, [memberType, companies.length]);

    const filteredCompanies = useMemo(() => {
        const keyword = companyName.trim().toLowerCase();
        if (!keyword) return [];
        return companies
            .filter((company) => company.companyName.toLowerCase().includes(keyword))
            .slice(0, 8);
    }, [companyName, companies]);

    const renderCompanyName = (name: string) => {
        const keyword = companyName.trim();
        if (!keyword) return name;
        const lowerName = name.toLowerCase();
        const lowerKeyword = keyword.toLowerCase();
        const idx = lowerName.indexOf(lowerKeyword);
        if (idx === -1) return name;

        return (
            <span>
                {name.slice(0, idx)}
                <span className="text-p-blue-primary font-bold">{name.slice(idx, idx + keyword.length)}</span>
                {name.slice(idx + keyword.length)}
            </span>
        );
    };

    const handleSelectCompany = (name: string) => {
        setCompanyName(name);
        setIsCompanyDropdownOpen(false);
        if (errors.companyName) setErrors(prev => ({ ...prev, companyName: '' }));
    };

    // -----------------------------------------
    // 폼 제출 핸들러
    // -----------------------------------------
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setApiError(null);

        // ----- 유효성 검사 시작 -----
        const newErrors = {
            name: '',
            phoneNumber: '',
            email: '',
            password: '',
            passwordConfirm: '',
            birth: '',
            companyName: '',
        };

        if (!name.trim()) newErrors.name = '이름을 입력해 주세요.';
        if (!phoneNumber.trim()) newErrors.phoneNumber = '전화번호를 입력해 주세요.';
        if (!email.trim()) {
            newErrors.email = '이메일을 입력해 주세요.';
        } else if (!emailPattern.test(email)) {
            newErrors.email = '올바른 이메일 형식을 입력해 주세요.';
        }
        if (!password.trim()) {
            newErrors.password = '비밀번호를 입력해 주세요.';
        } else {
            if (password.length < 8) newErrors.password = '비밀번호는 8자 이상이어야 합니다.';
            else if (!/[a-z]/.test(password)) newErrors.password = '비밀번호에 영문 소문자를 포함해야 합니다.';
            else if (!/[A-Z]/.test(password)) newErrors.password = '비밀번호에 영문 대문자를 포함해야 합니다.';
            else if (!/[0-9]/.test(password)) newErrors.password = '비밀번호에 숫자를 포함해야 합니다.';
            else if (!/[^a-zA-Z0-9]/.test(password)) newErrors.password = '비밀번호에 특수문자를 포함해야 합니다.';
        }
        if (!passwordConfirm.trim()) {
            newErrors.passwordConfirm = '비밀번호 확인을 입력해 주세요.';
        } else if (password !== passwordConfirm) {
            newErrors.passwordConfirm = '비밀번호가 일치하지 않습니다.';
        }
        if (!birth.trim()) newErrors.birth = '생년월일을 입력해 주세요.';
        if (memberType === 'corporate' && !companyName.trim()) newErrors.companyName = '기업명을 입력해 주세요.';

        setErrors(newErrors);

        // 에러가 하나라도 있으면 제출 중단
        if (Object.values(newErrors).some(error => error !== '')) {
            return;
        }

        // ----- 유효성 검사 끝 -----

        setIsLoading(true);

        try {
            const requestBody: Record<string, string> = {
                name,
                email,
                password,
                phoneNumber: phoneNumber.replace(/-/g, ''),
                birth: birth.replace(/-/g, ''),
            };

            if (memberType === 'corporate') {
                if (companyName) requestBody.companyName = companyName;
                if (rankName) requestBody.rankName = rankName;
            }

            const response = await api.post<SignUpResponse>(
                '/auth/signup',
                requestBody
            );

            if (response.data.code === 'SUCCESS') {
                toast.success('회원가입이 완료되었습니다. 로그인 페이지로 이동합니다.');
                navigate('/login');
            }
        } catch (err: any) {
            if (axios.isAxiosError(err) && err.response) {
                const status = err.response.status;
                const errorData = err.response.data as SignUpResponse;

                if (status === 409) { // 이메일 중복
                    setErrors(prev => ({ ...prev, email: errorData?.message || '이미 가입된 이메일입니다.' }));
                } else if (status === 404 && errorData.message.includes('기업')) { // 기업명 오류
                    setErrors(prev => ({ ...prev, companyName: errorData?.message || '존재하지 않는 기업입니다.' }));
                } else {
                    setApiError(errorData?.message || '회원가입 중 오류가 발생했습니다.');
                }
            } else {
                setApiError('서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    // -----------------------------------------
    // 컴포넌트 렌더링
    // -----------------------------------------
    return (
        <div className="signup-page-wrapper bg-[#EFEFEF] font-sans">
            <Header />
            <main className="signup-card bg-p-white w-full max-w-4xl rounded-xl shadow-custom border border-gray-100">
                {/* 페이지 타이틀 */}
                <h1 className="signup-title text-3xl font-bold text-text-light tracking-tight text-left font-nexon">
                    회원가입
                </h1>

                {/* --- Main Layout Grid --- */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-12 gap-y-6 mt-8">

                    {/* --- LEFT COLUMN: 회원 유형 --- */}
                    <div className="lg:col-span-1 space-y-2">
                        {/*<label className="block text-base font-medium text-gray-800 text-left">1. 회원 유형 선택</label>*/}
                        <div className="space-y-4">
                            {/* 일반회원 라디오 버튼 */}
                            <div className="relative cursor-pointer">
                                <input
                                    type="radio"
                                    id="type_individual"
                                    name="member_type"
                                    className="peer sr-only"
                                    checked={memberType === 'individual'}
                                    onChange={() => setMemberType('individual')}
                                />
                                <label
                                    htmlFor="type_individual"
                                    className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${memberType === 'individual'
                                        ? 'border-primary bg-primary shadow-md'
                                        : 'border-gray-300 bg-white hover:bg-gray-50'
                                        }`}
                                >
                                    <div className={`p-2 rounded-lg ${memberType === 'individual' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                        <User className="h-6 w-6" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className={`text-base font-bold ${memberType === 'individual' ? 'text-white' : 'text-gray-900'}`}>
                                            일반회원
                                        </span>
                                        <span className={`text-sm ${memberType === 'individual' ? 'text-blue-100' : 'text-gray-500'}`}>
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
                                    className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${memberType === 'corporate'
                                        ? 'border-primary bg-primary shadow-md'
                                        : 'border-gray-300 bg-white hover:bg-gray-50'
                                        }`}
                                >
                                    <div className={`p-2 rounded-lg ${memberType === 'corporate' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                        <Building2 className="h-6 w-6" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className={`text-base font-bold ${memberType === 'corporate' ? 'text-white' : 'text-gray-900'}`}>
                                            기업회원
                                        </span>
                                        <span className={`text-sm ${memberType === 'corporate' ? 'text-blue-100' : 'text-gray-500'}`}>
                                            단체 교육 사용자
                                        </span>
                                    </div>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* --- RIGHT COLUMN: 정보 입력 --- */}
                    <div className="lg:col-span-2">
                        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                            {/*<label className="block text-base font-medium text-gray-800 text-left -mb-2">2. 정보 입력</label>*/}

                            {/* ===== API 에러 메시지 표시 영역 ===== */}
                            {apiError && (
                                <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                                    <AlertCircle className="h-5 w-5 flex-shrink-0" />
                                    <span>{apiError}</span>
                                </div>
                            )}

                            {/* ===== 이름 & 생년월일 입력 필드 (2열) ===== */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-gray-800 text-left" htmlFor="name">
                                        이름
                                        {errors.name && <span className="text-xs text-red-600 ml-2 font-normal">{errors.name}</span>}
                                    </label>
                                    <input id="name" name="name" type="text" value={name} onChange={(e) => { setName(e.target.value); if (errors.name) setErrors(prev => ({ ...prev, name: '' })); }} placeholder="홍길동" className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-300'} bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none text-sm`} />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-gray-800 text-left" htmlFor="birth">
                                        생년월일
                                        {errors.birth && <span className="text-xs text-red-600 ml-2 font-normal">{errors.birth}</span>}
                                    </label>
                                    <input id="birth" name="birth" type="date" value={birth} onChange={(e) => { setBirth(e.target.value); if (errors.birth) setErrors(prev => ({ ...prev, birth: '' })); }} className={`w-full px-4 py-3 rounded-lg border ${errors.birth ? 'border-red-500' : 'border-gray-300'} bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none text-sm`} />
                                </div>
                            </div>

                            {/* ===== 전화번호 입력 필드 ===== */}
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-800 text-left" htmlFor="phone">
                                    전화번호
                                    {errors.phoneNumber && <span className="text-xs text-red-600 ml-2 font-normal">{errors.phoneNumber}</span>}
                                </label>
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    value={phoneNumber}
                                    onChange={(e) => {
                                        const rawValue = e.target.value.replace(/[^0-9]/g, '');
                                        let formatted = rawValue;
                                        if (rawValue.length > 3 && rawValue.length <= 7) {
                                            formatted = `${rawValue.slice(0, 3)}-${rawValue.slice(3)}`;
                                        } else if (rawValue.length > 7) {
                                            formatted = `${rawValue.slice(0, 3)}-${rawValue.slice(3, 7)}-${rawValue.slice(7, 11)}`;
                                        }
                                        setPhoneNumber(formatted);
                                        if (errors.phoneNumber) setErrors(prev => ({ ...prev, phoneNumber: '' }));
                                    }}
                                    placeholder="010-0000-0000"
                                    className={`w-full px-4 py-3 rounded-lg border ${errors.phoneNumber ? 'border-red-500' : 'border-gray-300'} bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none text-sm`}
                                />
                            </div>

                            {/* ===== 이메일 입력 필드 (인증 버튼 포함) ===== */}
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-800 text-left" htmlFor="email">
                                    이메일
                                    {errors.email && <span className="text-xs text-red-600 ml-2 font-normal">{errors.email}</span>}
                                </label>
                                <div className="flex gap-2">
                                    <input id="email" name="email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors(prev => ({ ...prev, email: '' })); setIsEmailSent(false); setIsEmailVerified(false); setVerificationCode(''); }} placeholder="example@email.com" disabled={isEmailVerified} className={`flex-1 px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300'} bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none disabled:bg-gray-100 text-sm`} />
                                    <button type="button" onClick={handleSendVerificationCode} disabled={isSendingCode || isEmailVerified} className="px-4 py-3 bg-primary text-white font-medium rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-sm">
                                        {isSendingCode ? '발송 중...' : isEmailVerified ? '인증완료' : isEmailSent ? '재인증' : '인증요청'}
                                    </button>
                                </div>
                            </div>

                            {/* ===== 인증번호/성공 메시지 ===== */}
                            {isEmailSent && !isEmailVerified && (
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-gray-800 text-left" htmlFor="verification_code">인증번호</label>
                                    <div className="flex gap-2">
                                        <input id="verification_code" name="verification_code" type="text" value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} placeholder="인증번호 6자리" className="flex-1 px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none text-sm" />
                                        <button type="button" onClick={handleVerifyCode} disabled={isVerifyingCode} className="px-4 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-sm">
                                            {isVerifyingCode ? '확인 중...' : '확인'}
                                        </button>
                                    </div>
                                </div>
                            )}
                            {success && <div className="text-green-600 text-sm">{success}</div>}

                            {/* ===== 비밀번호 & 비밀번호 확인 입력 필드 (2열) ===== */}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div className="space-y-2">

                                    <label className="block text-sm font-medium text-gray-800 text-left" htmlFor="password">

                                        비밀번호

                                        {errors.password && <span className="text-xs text-red-600 ml-2 font-normal">{errors.password}</span>}

                                    </label>

                                    <input id="password" name="password" type="password" value={password} onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors(prev => ({ ...prev, password: '' })); }} placeholder="········" className={`w-full px-4 py-3 rounded-lg border ${errors.password ? 'border-red-500' : 'border-gray-300'} bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none tracking-widest text-sm`} />

                                    <p className="text-xs text-gray-500">8자 이상, 영문 대/소문자, 숫자, 특수문자 포함</p>

                                </div>

                                <div className="space-y-2">

                                    <label className="block text-sm font-medium text-gray-800 text-left" htmlFor="password_confirm">

                                        비밀번호 확인

                                        {errors.passwordConfirm && <span className="text-xs text-red-600 ml-2 font-normal">{errors.passwordConfirm}</span>}

                                    </label>

                                    <input id="password_confirm" name="password_confirm" type="password" value={passwordConfirm} onChange={(e) => { setPasswordConfirm(e.target.value); if (errors.passwordConfirm) setErrors(prev => ({ ...prev, passwordConfirm: '' })); }} placeholder="········" className={`w-full px-4 py-3 rounded-lg border ${errors.passwordConfirm ? 'border-red-500' : 'border-gray-300'} bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none tracking-widest text-sm`} />

                                </div>

                            </div>

                            {/* ===== 기업회원 전용 필드 (조건부 렌더링) ===== */}
                            {memberType === 'corporate' && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-gray-800 text-left" htmlFor="company_name">
                                            기업명
                                            {errors.companyName && <span className="text-xs text-red-600 ml-2 font-normal">{errors.companyName}</span>}
                                        </label>
                                        <div className="relative">
                                            <input
                                                id="company_name"
                                                name="company_name"
                                                type="text"
                                                value={companyName}
                                                onChange={(e) => {
                                                    setCompanyName(e.target.value);
                                                    setIsCompanyDropdownOpen(true);
                                                    if (errors.companyName) setErrors(prev => ({ ...prev, companyName: '' }));
                                                }}
                                                onFocus={() => setIsCompanyDropdownOpen(true)}
                                                onBlur={() => {
                                                    setTimeout(() => setIsCompanyDropdownOpen(false), 150);
                                                }}
                                                placeholder="기업명을 입력해 주세요"
                                                className={`w-full px-4 py-3 rounded-lg border ${errors.companyName ? 'border-red-500' : 'border-gray-300'} bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none text-sm`}
                                            />

                                            {isCompanyDropdownOpen && (companyName.trim().length > 0) && (
                                                <div className="absolute z-20 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-56 overflow-y-auto">
                                                    {isCompanyListLoading ? (
                                                        <div className="px-4 py-3 text-sm text-gray-400">검색 중...</div>
                                                    ) : filteredCompanies.length > 0 ? (
                                                        filteredCompanies.map((company) => (
                                                            <button
                                                                key={company.companyId}
                                                                type="button"
                                                                onMouseDown={() => handleSelectCompany(company.companyName)}
                                                                className="w-full text-left px-4 py-2.5 hover:bg-blue-50 text-sm text-gray-700"
                                                            >
                                                                {renderCompanyName(company.companyName)}
                                                            </button>
                                                        ))
                                                    ) : (
                                                        <div className="px-4 py-3 text-sm text-gray-400">검색 결과가 없습니다.</div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-gray-800 text-left" htmlFor="rank_name">
                                            직급 (선택)
                                        </label>
                                        <input id="rank_name" name="rank_name" type="text" value={rankName} onChange={(e) => setRankName(e.target.value)} placeholder="직급을 입력해 주세요" className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none text-sm" />
                                    </div>
                                </div>
                            )}

                            {/* ===== 회원가입 버튼 ===== */}
                            <div className="pt-4">
                                <button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-blue-600 text-white font-bold text-lg py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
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
                    </div>
                </div>
            </main>
        </div>
    );
};

