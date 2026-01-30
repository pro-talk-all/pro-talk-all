import React from 'react';
import { KeyRound, Mail, ArrowLeft } from 'lucide-react';

// UI만 구현되어 있음

const FindPassword: React.FC = () => {
    return (
        <div className="bg-background-light font-sans flex items-center justify-center min-h-screen py-10">
            {/* Central Card */}
            <div className="w-full max-w-[480px] flex flex-col gap-6 rounded-xl bg-card-light p-8 shadow-custom border border-gray-200">
                {/* Header Section */}
                <div className="flex flex-col items-center gap-2 pt-2">
                    {/* Icon */}
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <KeyRound className="h-7 w-7 text-primary" />
                    </div>
                    {/* Headline */}
                    <h3 className="text-text-light tracking-tight text-2xl font-bold leading-tight text-center">
                        비밀번호 찾기
                    </h3>
                    {/* Description */}
                    <p className="text-gray-600 text-base font-normal leading-normal text-center pt-1 px-4">
                        비밀번호를 찾고자 하는 아이디를 입력해 주세요.
                    </p>
                </div>

                {/* Form Section */}
                <form className="flex flex-col gap-5 pt-2" onSubmit={(e) => e.preventDefault()}>
                    {/* Email/ID Input */}
                    <div className="flex flex-col gap-2">
                        <label className="sr-only" htmlFor="email">이메일 또는 아이디</label>
                        <div className="relative">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                <Mail className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                id="email"
                                type="text"
                                placeholder="이메일 또는 아이디"
                                className="w-full h-14 pl-12 pr-4 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors"
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full h-12 px-5 bg-primary hover:bg-blue-600 text-white text-base font-bold rounded-lg transition-colors shadow-sm"
                    >
                        다음
                    </button>
                </form>

                {/* Footer Link */}
                <div className="flex justify-center pb-2 pt-2">
                    <a
                        href="#"
                        className="group inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-1 text-sm font-normal text-gray-500 hover:text-primary transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span className="underline-offset-4 group-hover:underline">로그인으로 돌아가기</span>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default FindPassword;
