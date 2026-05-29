import { getApiErrorDetails } from '@/shared/api/error';

const LOGIN_ERROR_MESSAGES_BY_STATUS: Record<number, string> = {
    400: '필수 입력값이 누락되었습니다.',
    401: '이메일 또는 비밀번호가 일치하지 않습니다.',
    403: '승인되지 않은 계정입니다. 관리자에게 문의해 주세요.',
};

export const getLoginErrorMessage = (error: unknown) => {
    const { hasResponse, status, message } = getApiErrorDetails(error);

    if (hasResponse) {
        return (status ? LOGIN_ERROR_MESSAGES_BY_STATUS[status] : undefined)
            ?? message
            ?? '로그인 중 오류가 발생했습니다.';
    }

    return '서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.';
};
