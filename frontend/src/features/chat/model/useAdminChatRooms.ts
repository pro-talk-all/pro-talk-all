import { useCallback, useEffect, useState } from 'react';
import { chatApi } from '../api/chatApi';
import type { ChatMessage } from './types';

const DEFAULT_CHAT_ROOM_POLL_INTERVAL_MS = 3000;

interface UseAdminChatRoomsOptions {
  pollIntervalMs?: number;
}

export function useAdminChatRooms({
  pollIntervalMs = DEFAULT_CHAT_ROOM_POLL_INTERVAL_MS,
}: UseAdminChatRoomsOptions = {}) {
  const [rooms, setRooms] = useState<ChatMessage[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchRooms = useCallback(async () => {
    try {
      setRooms(await chatApi.getRooms());
      setError(null);
    } catch {
      setError('상담 요청 목록을 불러오지 못했습니다.');
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void fetchRooms();
    }, 0);

    const intervalId = setInterval(fetchRooms, pollIntervalMs);

    return () => {
      window.clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [fetchRooms, pollIntervalMs]);

  return {
    rooms,
    error,
    refetchRooms: fetchRooms,
  };
}
