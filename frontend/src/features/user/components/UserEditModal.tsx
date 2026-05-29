import { X } from 'lucide-react';
import { useUserProfileEdit } from '../model/useUserProfileEdit';

interface UserEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  phoneNumber: string;
}

export function UserEditModal({ isOpen, onClose, userName, phoneNumber }: UserEditModalProps) {
  const {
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
  } = useUserProfileEdit({ isOpen, userName, phoneNumber, onClose });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-primary transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold text-gray-900 mb-6">회원 정보 수정</h2>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-800 mb-1">이름</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-800 mb-1">전화번호</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => updatePhone(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-800 mb-1">비밀번호</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-800 mb-1">비밀번호 확인</label>
            <input
              type="password"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="mt-4 bg-primary text-white font-medium py-2 rounded-lg hover:bg-primary/90 transition-colors disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? '수정 중...' : '완료'}
          </button>
        </div>
      </div>
    </div>
  );
}
