import React, { useState } from 'react';
import { X } from 'lucide-react';

interface MemberEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  phoneNumber: string;
}

export const UserEditModal: React.FC<MemberEditModalProps> = ({
                                                                  isOpen,
                                                                  onClose,
                                                                  userName,
                                                                  phoneNumber,
                                                                }) => {
  const [name, setName] = useState(userName);
  const [phone, setPhone] = useState(phoneNumber);
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');

  if (!isOpen) return null;

  const handleSubmit = () => {
    // TODO: 유효성 검사 후 API 호출
    console.log({ name, phone, password, passwordConfirm });
    onClose();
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
