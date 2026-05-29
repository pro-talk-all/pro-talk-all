import { useCallback, useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { authApi } from '../api/authApi';
import { getApiErrorDetails } from '@/shared/api/error';
import {
  buildSignUpRequest,
  createEmptySignUpFieldErrors,
  hasSignUpFieldErrors,
  validateSignUpForm,
  type SignUpFieldErrors,
} from './signup';
import { useCompanyOptions } from './useCompanyOptions';
import { useEmailVerification } from './useEmailVerification';
import { useSignUpFields } from './useSignUpFields';

interface UseSignUpFormOptions {
  onSuccess: () => void;
}

export function useSignUpForm({ onSuccess }: UseSignUpFormOptions) {
  const [errors, setErrors] = useState(createEmptySignUpFieldErrors);
  const [apiError, setApiError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const clearFieldError = useCallback((field: keyof SignUpFieldErrors) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
  }, []);

  const {
    memberType,
    setMemberType,
    name,
    updateName,
    phoneNumber,
    updatePhoneNumber,
    email,
    updateEmailValue,
    password,
    updatePassword,
    passwordConfirm,
    updatePasswordConfirm,
    birth,
    updateBirth,
    companyName,
    setCompanyName,
    rankName,
    setRankName,
    formValues,
  } = useSignUpFields({ clearFieldError });

  const {
    verificationCode,
    setVerificationCode,
    isEmailSent,
    isEmailVerified,
    isSendingCode,
    isVerifyingCode,
    resetEmailVerification,
    handleSendVerificationCode,
    handleVerifyCode,
  } = useEmailVerification({
    email,
    errors,
    setErrors,
    setApiError,
    setSuccess,
  });

  const {
    filteredCompanies,
    isCompanyListLoading,
    isCompanyDropdownOpen,
    setIsCompanyDropdownOpen,
  } = useCompanyOptions({
    memberType,
    companyName,
    setApiError,
  });

  const updateEmail = useCallback((value: string) => {
    updateEmailValue(value);
    resetEmailVerification();
  }, [resetEmailVerification, updateEmailValue]);

  const updateCompanyName = useCallback((value: string) => {
    setCompanyName(value);
    setIsCompanyDropdownOpen(true);
    clearFieldError('companyName');
  }, [clearFieldError, setCompanyName, setIsCompanyDropdownOpen]);

  const handleSelectCompany = useCallback((value: string) => {
    setCompanyName(value);
    setIsCompanyDropdownOpen(false);
    clearFieldError('companyName');
  }, [clearFieldError, setCompanyName, setIsCompanyDropdownOpen]);

  const handleSubmit = useCallback(async (event: FormEvent) => {
    event.preventDefault();
    setApiError(null);

    const newErrors = validateSignUpForm(formValues);
    setErrors(newErrors);

    if (hasSignUpFieldErrors(newErrors)) return;

    setIsLoading(true);

    try {
      await authApi.signup(buildSignUpRequest(formValues));
      toast.success('회원가입이 완료되었습니다. 로그인 페이지로 이동합니다.');
      onSuccess();
    } catch (submitError) {
      const { hasResponse, status, message } = getApiErrorDetails(submitError);

      if (hasResponse) {
        if (status === 409) {
          setErrors((prev) => ({ ...prev, email: message || '이미 가입된 이메일입니다.' }));
        } else if (status === 404 && message?.includes('기업')) {
          setErrors((prev) => ({ ...prev, companyName: message || '존재하지 않는 기업입니다.' }));
        } else {
          setApiError(message || '회원가입 중 오류가 발생했습니다.');
        }
      } else {
        setApiError('서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [formValues, onSuccess]);

  return {
    memberType,
    setMemberType,
    name,
    updateName,
    phoneNumber,
    updatePhoneNumber,
    email,
    updateEmail,
    password,
    updatePassword,
    passwordConfirm,
    updatePasswordConfirm,
    birth,
    updateBirth,
    companyName,
    updateCompanyName,
    rankName,
    setRankName,
    filteredCompanies,
    isCompanyListLoading,
    isCompanyDropdownOpen,
    setIsCompanyDropdownOpen,
    handleSelectCompany,
    verificationCode,
    setVerificationCode,
    isEmailSent,
    isEmailVerified,
    isSendingCode,
    isVerifyingCode,
    errors,
    apiError,
    success,
    isLoading,
    handleSendVerificationCode,
    handleVerifyCode,
    handleSubmit,
  };
}
