import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import api from '@/shared/api/axiosInstance';
import { useAuthStore } from '@/features/auth/model/useAuthStore';

interface UserEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  phoneNumber: string;
}

export function UserEditModal({ isOpen, onClose, userName, phoneNumber, }: UserEditModalProps){

  const userInfo = useAuthStore((state) => state.userInfo);
  const setUserInfo = useAuthStore((state) => state.setUserInfo);

  const [name, setName] = useState(userName);
  const [phone, setPhone] = useState(phoneNumber);
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // 모달 열릴 때마다 초기값 리셋
  useEffect(() => {
    if (isOpen) {
      setName(userName);
      setPhone(phoneNumber);
      setPassword('');
      setPasswordConfirm('');
    }
  }, [isOpen, userName, phoneNumber]);

  if (!isOpen) return null;

  const handleSubmit = async () => {

    // 유효성 검사
    if (!name.trim()) {
      alert("이름을 입력해주세요.");
      return;
    }

    // 비밀번호 변경 시도 검사
    if (password && password !== passwordConfirm) {
      alert("새 비밀번호가 일치하지 않습니다.");
      return;
    }

    setIsLoading(true);

    try{
      // 요청 데이터 구성
      const payload: any = {
        name: name,
        phoneNumber: phone,
      };

      if (password) {
        payload.password = password;
      }

      // API 호출
      if (!userInfo?.userId) return;

      const response = await api.put('/users/', payload);

      if (response.data.code === 'SUCCESS' || response.status === 200) {
        // 기존 userInfo에 변경된 내용만 덮어쓰기
        setUserInfo({
          ...userInfo,
          name: name,
          phoneNumber: phone,
        });

        onClose();
      }
    } catch (error) {
      console.error("회원 수정 실패:", error);

    } finally {
      setIsLoading(false);
    }

  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 relative">
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-primary transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 타이틀 */}
        <h2 className="text-xl font-bold text-gray-900 mb-6">회원 정보 수정</h2>

        {/* 입력 폼 */}
        <div className="flex flex-col gap-4">
          {/* 이름 */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-800 mb-1">이름</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* 전화번호 */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-800 mb-1">전화번호</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* 비밀번호 */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-800 mb-1">비밀번호</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* 비밀번호 확인 */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-800 mb-1">비밀번호 확인</label>
            <input
              type="password"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* 완료 버튼 */}
          <button
            onClick={handleSubmit}
            className="mt-4 bg-primary text-white font-medium py-2 rounded-lg hover:bg-primary/90 transition-colors"
          >
            완료
          </button>
        </div>
      </div>
    </div>
  );
};
