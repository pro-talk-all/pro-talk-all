import { useCallback, useState, type FormEvent } from 'react';
import { authApi } from '../api/authApi';
import { getLoginErrorMessage } from './loginError';
import { useAuthStore } from './useAuthStore';

interface UseLoginFormOptions {
  onSuccess: () => void;
}

export function useLoginForm({ onSuccess }: UseLoginFormOptions) {
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = useCallback(
    async (event: FormEvent) => {
      event.preventDefault();
      setError(null);

      if (!email.trim()) {
        setError('이메일을 입력해 주세요.');
        return;
      }

      if (!password.trim()) {
        setError('비밀번호를 입력해 주세요.');
        return;
      }

      setIsLoading(true);

      try {
        const { accessToken } = await authApi.login(email, password);

        try {
          const user = await authApi.getCurrentUser(accessToken);
          login(accessToken, user);
          onSuccess();
        } catch {
          setError('사용자 정보를 불러오는데 실패했습니다.');
        }
      } catch (loginError) {
        setError(getLoginErrorMessage(loginError));
      } finally {
        setIsLoading(false);
      }
    },
    [email, login, onSuccess, password]
  );

  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    isLoading,
    handleSubmit,
  };
}
