import { useCallback, useState, type FormEvent } from 'react';
import { userApi } from '../api/userApi';

interface UsePasswordConfirmationOptions {
  onClose: () => void;
  onConfirm: () => void;
}

export function usePasswordConfirmation({ onClose, onConfirm }: UsePasswordConfirmationOptions) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      setError(null);

      if (!password.trim()) {
        setError('비밀번호를 입력해주세요.');
        return;
      }

      setIsLoading(true);

      try {
        await userApi.verifyPassword(password);
        setPassword('');
        onConfirm();
        onClose();
      } catch {
        setError('서버 연결 실패');
      } finally {
        setIsLoading(false);
      }
    },
    [onClose, onConfirm, password],
  );

  return {
    password,
    setPassword,
    error,
    isLoading,
    handleSubmit,
  };
}
