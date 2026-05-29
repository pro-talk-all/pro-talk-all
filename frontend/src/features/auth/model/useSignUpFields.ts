import { useCallback, useMemo, useState } from 'react';
import { formatPhoneInput } from '@/shared/lib/profile';
import type { SignUpFieldErrors, SignUpFormValues } from './signup';

interface UseSignUpFieldsOptions {
  clearFieldError: (field: keyof SignUpFieldErrors) => void;
}

export function useSignUpFields({ clearFieldError }: UseSignUpFieldsOptions) {
  const [memberType, setMemberType] = useState<SignUpFormValues['memberType']>('individual');
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [birth, setBirth] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [rankName, setRankName] = useState('');

  const formValues = useMemo(() => ({
    memberType,
    name,
    phoneNumber,
    email,
    password,
    passwordConfirm,
    birth,
    companyName,
    rankName,
  }), [birth, companyName, email, memberType, name, password, passwordConfirm, phoneNumber, rankName]);

  const updateName = useCallback((value: string) => {
    setName(value);
    clearFieldError('name');
  }, [clearFieldError]);

  const updatePhoneNumber = useCallback((value: string) => {
    setPhoneNumber(formatPhoneInput(value));
    clearFieldError('phoneNumber');
  }, [clearFieldError]);

  const updateEmailValue = useCallback((value: string) => {
    setEmail(value);
    clearFieldError('email');
  }, [clearFieldError]);

  const updatePassword = useCallback((value: string) => {
    setPassword(value);
    clearFieldError('password');
  }, [clearFieldError]);

  const updatePasswordConfirm = useCallback((value: string) => {
    setPasswordConfirm(value);
    clearFieldError('passwordConfirm');
  }, [clearFieldError]);

  const updateBirth = useCallback((value: string) => {
    setBirth(value);
    clearFieldError('birth');
  }, [clearFieldError]);

  return {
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
  };
}
