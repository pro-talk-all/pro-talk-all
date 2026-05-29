import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/shared/lib/class-name';

type AuthMethod = 'phone' | 'email';

interface AuthMethodTabProps {
    label: string;
    value: AuthMethod;
    selectedValue: AuthMethod;
    onSelect: (value: AuthMethod) => void;
}

interface TextFieldProps {
    label: string;
    type?: string;
    placeholder: string;
}

interface VerificationFieldProps extends TextFieldProps {
    buttonLabel: string;
}

function AuthMethodTab({ label, value, selectedValue, onSelect }: AuthMethodTabProps) {
    const isSelected = selectedValue === value;

    return (
        <button
            type="button"
            onClick={() => onSelect(value)}
            className={cn(
                'flex flex-1 items-center justify-center border-b-[3px] pb-3 pt-2 cursor-pointer transition-colors',
                isSelected
                    ? 'border-primary text-text-light font-bold'
                    : 'border-transparent text-gray-400 hover:text-gray-500 font-medium'
            )}
        >
            <p className="text-base leading-normal">{label}</p>
        </button>
    );
}

function TextField({ label, type = 'text', placeholder }: TextFieldProps) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-text-light text-base font-medium leading-normal text-left">
                {label}
            </label>
            <input
                type={type}
                className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                placeholder={placeholder}
            />
        </div>
    );
}

function VerificationField({ label, type = 'text', placeholder, buttonLabel }: VerificationFieldProps) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-text-light text-base font-medium leading-normal text-left">
                {label}
            </label>
            <div className="flex gap-2">
                <input
                    type={type}
                    className="flex-1 min-w-0 h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                    placeholder={placeholder}
                />
                <button
                    type="button"
                    className="min-w-[100px] h-12 px-4 bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm font-bold rounded-lg transition-colors whitespace-nowrap"
                >
                    {buttonLabel}
                </button>
            </div>
        </div>
    );
}

export function FindId() {
    const [authMethod, setAuthMethod] = useState<AuthMethod>('phone');

    return (
        <div className="bg-background-light font-sans flex items-center justify-center min-h-screen py-10">
            <div className="w-full max-w-[480px] bg-card-light rounded-lg shadow-custom border border-gray-200 flex flex-col overflow-hidden">
                <div className="px-8 pt-10 pb-6 text-left">
                    <h1 className="text-text-light text-2xl font-bold leading-tight">아이디 찾기</h1>
                </div>

                <div className="px-8 pb-6">
                    <div className="flex border-b border-gray-300">
                        <AuthMethodTab
                            label="휴대폰 인증"
                            value="phone"
                            selectedValue={authMethod}
                            onSelect={setAuthMethod}
                        />
                        <AuthMethodTab
                            label="이메일 인증"
                            value="email"
                            selectedValue={authMethod}
                            onSelect={setAuthMethod}
                        />
                    </div>
                </div>

                <form className="px-8 pb-10 flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                    <TextField label="이름" placeholder="이름을 입력해 주세요" />

                    {authMethod === 'phone' ? (
                        <VerificationField
                            label="휴대폰 번호"
                            type="tel"
                            placeholder="휴대폰 번호 (-없이 입력)"
                            buttonLabel="인증번호 발송"
                        />
                    ) : (
                        <VerificationField
                            label="이메일"
                            type="email"
                            placeholder="이메일을 입력해 주세요"
                            buttonLabel="인증번호 발송"
                        />
                    )}

                    <div className="flex justify-end pt-1">
                        <Link to="/find-password" className="text-sm text-gray-400 hover:text-primary transition-colors">
                            비밀번호 찾기
                        </Link>
                    </div>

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
}
