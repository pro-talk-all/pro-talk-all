import { useCallback, useState, type Dispatch, type SetStateAction } from 'react';
import { mailApi } from '../api/mailApi';
import { getApiErrorMessage } from '@/shared/api/error';
import { validateEmailField, type SignUpFieldErrors } from './signup';

interface UseEmailVerificationOptions {
  email: string;
  errors: SignUpFieldErrors;
  setErrors: Dispatch<SetStateAction<SignUpFieldErrors>>;
  setApiError: (message: string | null) => void;
  setSuccess: (message: string | null) => void;
}

export function useEmailVerification({
  email,
  errors,
  setErrors,
  setApiError,
  setSuccess,
}: UseEmailVerificationOptions) {
  const [verificationCode, setVerificationCode] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [isVerifyingCode, setIsVerifyingCode] = useState(false);

  const resetEmailVerification = useCallback(() => {
    setIsEmailSent(false);
    setIsEmailVerified(false);
    setVerificationCode('');
  }, []);

  const handleSendVerificationCode = useCallback(async () => {
    setApiError(null);
    setSuccess(null);

    const newErrors = { ...errors, email: validateEmailField(email) };
    setErrors(newErrors);

    if (newErrors.email) return;

    setIsSendingCode(true);

    try {
      await mailApi.sendVerificationCode(email);
      setIsEmailSent(true);
      setSuccess('인증번호가 발송되었습니다. 이메일을 확인해 주세요.');
    } catch (sendError) {
      setApiError(getApiErrorMessage(sendError, '인증번호 발송에 실패했습니다.'));
    } finally {
      setIsSendingCode(false);
    }
  }, [email, errors, setApiError, setErrors, setSuccess]);

  const handleVerifyCode = useCallback(async () => {
    setApiError(null);
    setSuccess(null);

    if (!verificationCode.trim()) {
      setApiError('인증번호를 입력해 주세요.');
      return;
    }

    setIsVerifyingCode(true);

    try {
      await mailApi.verifyCode(email, verificationCode);
      setIsEmailVerified(true);
      setSuccess('이메일 인증이 완료되었습니다.');
    } catch (verifyError) {
      setApiError(getApiErrorMessage(verifyError, '인증번호가 일치하지 않습니다.'));
    } finally {
      setIsVerifyingCode(false);
    }
  }, [email, setApiError, setSuccess, verificationCode]);

  return {
    verificationCode,
    setVerificationCode,
    isEmailSent,
    isEmailVerified,
    isSendingCode,
    isVerifyingCode,
    resetEmailVerification,
    handleSendVerificationCode,
    handleVerifyCode,
  };
}
