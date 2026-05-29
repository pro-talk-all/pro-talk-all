import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useAuthStore } from '@/features/auth';
import { userApi } from '../api/userApi';
import type { UserUpdatePayload } from '../types/user.types';
import { formatPhoneInput, toDigitsOnly } from '@/shared/lib/profile';

interface UseUserProfileEditOptions {
  isOpen: boolean;
  userName: string;
  phoneNumber: string;
  onClose: () => void;
}

export function useUserProfileEdit({
  isOpen,
  userName,
  phoneNumber,
  onClose,
}: UseUserProfileEditOptions) {
  const userInfo = useAuthStore((state) => state.userInfo);
  const setUserInfo = useAuthStore((state) => state.setUserInfo);
  const [name, setName] = useState(userName);
  const [phone, setPhone] = useState(phoneNumber);
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    setName(userName);
    setPhone(formatPhoneInput(phoneNumber));
    setPassword('');
    setPasswordConfirm('');
  }, [isOpen, phoneNumber, userName]);

  const updatePhone = useCallback((value: string) => {
    setPhone(formatPhoneInput(value));
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!name.trim()) {
      toast.error('이름을 입력해주세요.');
      return;
    }

    if (password && password !== passwordConfirm) {
      toast.error('새 비밀번호가 일치하지 않습니다.');
      return;
    }

    setIsLoading(true);

    try {
      if (!userInfo?.userId) {
        toast.error('사용자 정보를 찾을 수 없습니다.');
        return;
      }

      const payload: UserUpdatePayload = {
        name,
        phoneNumber: toDigitsOnly(phone),
      };

      if (password) {
        payload.password = password;
      }

      await userApi.updateCurrentUser(payload);

      setUserInfo({
        ...userInfo,
        name,
        phoneNumber: toDigitsOnly(phone),
      });

      toast.success('회원 정보가 수정되었습니다.');
      onClose();
    } catch {
      toast.error('회원 정보 수정에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  }, [name, onClose, password, passwordConfirm, phone, setUserInfo, userInfo]);

  return {
    name,
    setName,
    phone,
    updatePhone,
    password,
    setPassword,
    passwordConfirm,
    setPasswordConfirm,
    isLoading,
    handleSubmit,
  };
}
