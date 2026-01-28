import React, { useState } from 'react';

type AuthMethod = 'phone' | 'email';

const FindId: React.FC = () => {
    const [authMethod, setAuthMethod] = useState<AuthMethod>('phone');

    return (
        <div className="bg-background-light font-sans flex items-center justify-center min-h-screen py-10">
            {/* Main Card */}
            <div className="w-full max-w-[480px] bg-card-light rounded-lg shadow-custom border border-gray-200 flex flex-col overflow-hidden">
                {/* Header Section */}
                <div className="px-8 pt-10 pb-6 text-left">
                    <h1 className="text-text-light text-2xl font-bold leading-tight">아이디 찾기</h1>
                </div>

                {/* Tabs */}
                <div className="px-8 pb-6">
                    <div className="flex border-b border-gray-300">
                        <button
                            type="button"
                            onClick={() => setAuthMethod('phone')}
                            className={`flex flex-1 items-center justify-center border-b-[3px] pb-3 pt-2 cursor-pointer transition-colors ${authMethod === 'phone'
                                ? 'border-primary text-text-light font-bold'
                                : 'border-transparent text-gray-400 hover:text-gray-500 font-medium'
                                }`}
                        >
                            <p className="text-base leading-normal">휴대폰 인증</p>
                        </button>
                        <button
                            type="button"
                            onClick={() => setAuthMethod('email')}
                            className={`flex flex-1 items-center justify-center border-b-[3px] pb-3 pt-2 cursor-pointer transition-colors ${authMethod === 'email'
                                ? 'border-primary text-text-light font-bold'
                                : 'border-transparent text-gray-400 hover:text-gray-500 font-medium'
                                }`}
                        >
                            <p className="text-base leading-normal">이메일 인증</p>
                        </button>
                    </div>
                </div>

                {/* Form Content */}
                <form className="px-8 pb-10 flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                    {/* Name Field */}
                    <div className="flex flex-col gap-2">
                        <label className="text-text-light text-base font-medium leading-normal text-left">이름</label>
                        <input
                            type="text"
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                            placeholder="이름을 입력해 주세요"
                        />
                    </div>

                    {authMethod === 'phone' ? (
                        /* Phone Number Field with Button */
                        <div className="flex flex-col gap-2">
                            <label className="text-text-light text-base font-medium leading-normal text-left">휴대폰 번호</label>
                            <div className="flex gap-2">
                                <input
                                    type="tel"
                                    className="flex-1 min-w-0 h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                                    placeholder="휴대폰 번호 (-없이 입력)"
                                />
                                <button
                                    type="button"
                                    className="min-w-[100px] h-12 px-4 bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm font-bold rounded-lg transition-colors whitespace-nowrap"
                                >
                                    인증번호 발송
                                </button>
                            </div>
                        </div>
                    ) : (
                        /* Email Field with Button */
                        <div className="flex flex-col gap-2">
                            <label className="text-text-light text-base font-medium leading-normal text-left">이메일</label>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    className="flex-1 min-w-0 h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                                    placeholder="이메일을 입력해 주세요"
                                />
                                <button
                                    type="button"
                                    className="min-w-[100px] h-12 px-4 bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm font-bold rounded-lg transition-colors whitespace-nowrap"
                                >
                                    인증번호 발송
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Helper Links */}
                    <div className="flex justify-end pt-1">
                        <a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">
                            비밀번호 찾기
                        </a>
                    </div>

                    {/* Main Action Button */}
                    <button
                        type="submit"
                        className="w-full h-12 px-4 bg-primary hover:bg-blue-600 text-white text-base font-bold rounded-lg transition-colors mt-2 shadow-sm"
                    >
                        아이디 찾기
                    </button>
                </form>
            </div>
        </div>
    );
};

export default FindId;
