import type { SignUpRequest } from './types';
import { toDigitsOnly } from '@/shared/lib/profile';

export type MemberType = 'individual' | 'corporate';

export interface SignUpFieldErrors {
    name: string;
    phoneNumber: string;
    email: string;
    password: string;
    passwordConfirm: string;
    birth: string;
    companyName: string;
}

export interface SignUpFormValues {
    memberType: MemberType;
    name: string;
    phoneNumber: string;
    email: string;
    password: string;
    passwordConfirm: string;
    birth: string;
    companyName: string;
    rankName: string;
}

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const createEmptySignUpFieldErrors = (): SignUpFieldErrors => ({
    name: '',
    phoneNumber: '',
    email: '',
    password: '',
    passwordConfirm: '',
    birth: '',
    companyName: '',
});

export const validateEmailField = (email: string) => {
    if (!email.trim()) return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(email)) return '올바른 이메일 형식을 입력해 주세요.';
    return '';
};

const validatePasswordField = (password: string) => {
    if (!password.trim()) return '비밀번호를 입력해 주세요.';
    if (password.length < 8) return '비밀번호는 8자 이상이어야 합니다.';
    if (!/[a-z]/.test(password)) return '비밀번호에 영문 소문자를 포함해야 합니다.';
    if (!/[A-Z]/.test(password)) return '비밀번호에 영문 대문자를 포함해야 합니다.';
    if (!/[0-9]/.test(password)) return '비밀번호에 숫자를 포함해야 합니다.';
    if (!/[^a-zA-Z0-9]/.test(password)) return '비밀번호에 특수문자를 포함해야 합니다.';
    return '';
};

export const validateSignUpForm = ({
    memberType,
    name,
    phoneNumber,
    email,
    password,
    passwordConfirm,
    birth,
    companyName,
}: SignUpFormValues): SignUpFieldErrors => {
    const errors = createEmptySignUpFieldErrors();

    if (!name.trim()) errors.name = '이름을 입력해 주세요.';
    if (!phoneNumber.trim()) errors.phoneNumber = '전화번호를 입력해 주세요.';

    errors.email = validateEmailField(email);
    errors.password = validatePasswordField(password);

    if (!passwordConfirm.trim()) {
        errors.passwordConfirm = '비밀번호 확인을 입력해 주세요.';
    } else if (password !== passwordConfirm) {
        errors.passwordConfirm = '비밀번호가 일치하지 않습니다.';
    }

    if (!birth.trim()) errors.birth = '생년월일을 입력해 주세요.';
    if (memberType === 'corporate' && !companyName.trim()) {
        errors.companyName = '기업명을 입력해 주세요.';
    }

    return errors;
};

export const hasSignUpFieldErrors = (errors: SignUpFieldErrors) => (
    Object.values(errors).some((error) => error !== '')
);

export const buildSignUpRequest = ({
    memberType,
    name,
    email,
    password,
    phoneNumber,
    birth,
    companyName,
    rankName,
}: SignUpFormValues): SignUpRequest => {
    const requestBody: SignUpRequest = {
        name,
        email,
        password,
        phoneNumber: toDigitsOnly(phoneNumber),
        birth: toDigitsOnly(birth),
    };

    if (memberType === 'corporate') {
        if (companyName) requestBody.companyName = companyName;
        if (rankName) requestBody.rankName = rankName;
    }

    return requestBody;
};
