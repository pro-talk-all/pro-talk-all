import { useState } from 'react';
import { Edit2 } from 'lucide-react';
import { UserEditModal } from './UserEditModal';
import { PasswordConfirmModal } from './PasswordConfirmModal';
import type { UserInfo } from "@/features/auth/model/types";

interface UserInfoSectionProps {
    userInfo: UserInfo;
}

export const UserInfoSection = ({ userInfo }: UserInfoSectionProps) => {

  const [ isEditModalOpen, setIsEditModalOpen ] = useState(false);
  const [ isPasswordModalOpen, setIsPasswordModalOpen ] = useState(false);

  const handleEditClick = () => setIsPasswordModalOpen(true);
  const handlePasswordConfirmed = () => setIsEditModalOpen(true);

  // 날짜 포맷팅 함수
  const formatJoinedDate = (dateString?: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}.${month}.${day}`;
  };

  return (

    <section className="flex w-full gap-6 items-stretch">
      {/* 좌측 카드 (프로필 정보) */}
      <div className="flex-1 relative bg-white rounded-2xl px-6 py-3 flex items-start gap-6 shadow-sm border border-gray-100">

        {/* 프로필 이미지 & 이름/온도 */}
        <div className="w-1/2 flex items-center gap-6 pr-6 border-r border-gray-200">
          <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-10 text-gray-400"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v1.2h19.2v-1.2c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-2xl font-bold text-gray-900">{userInfo.name}</span>
            <span className="text-sm text-primary mt-1">
                            매너온도 {userInfo.mannerTemp ?? 36.5}℃
                        </span>
          </div>
        </div>

        {/* 상세 정보 */}
        <div className="w-1/2 flex flex-col justify-start gap-2 text-sm text-gray-600">
          <div className="flex items-center">
            <span className="font-semibold text-gray-800 w-20 mr-3">전화번호</span>
            <span className="text-gray-300">|</span>
            <span className="ml-3">{userInfo.phoneNumber || '-'}</span>
          </div>

          <div className="flex items-center">
            <span className="font-semibold text-gray-800 w-20 mr-3">생년월일</span>
            <span className="text-gray-300">|</span>
            <span className="ml-3">{userInfo.birth || '-'}</span>
          </div>

          <div className="flex items-center">
            <span className="font-semibold text-gray-800 w-20 mr-3">가입일자</span>
            <span className="text-gray-300">|</span>
            <span className="ml-3">{formatJoinedDate(userInfo.createdAt)}</span>
          </div>
        </div>

        {/* 수정 버튼 */}
        <button
          className="absolute bottom-4 right-4 w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors"
          onClick={handleEditClick}
        >
          <Edit2 className="w-4 h-4" />
        </button>

        {/* 모달 */}
        <PasswordConfirmModal
          isOpen={isPasswordModalOpen}
          onClose={() => setIsPasswordModalOpen(false)}
          onConfirm={handlePasswordConfirmed}
        />
        <UserEditModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          userName={userInfo.name}
          phoneNumber={userInfo.phoneNumber || ''}
        />
      </div>

      {/* 우측 카드 (기업/일반 정보) */}
      <div className="w-1/3 border-l border-gray-200 px-6 py-3 flex flex-col justify-start bg-white rounded-2xl shadow-sm border-gray-100">
        {userInfo.company ? (
          <>
            <span className="text-xl font-bold text-gray-900">기업 회원</span>
            <div className="mt-6 text-sm text-gray-600 flex flex-col gap-2">
              <div>
                <span className="font-medium text-gray-800">소속기업</span> | {userInfo.company.companyName}
              </div>
              <div>
                <span className="font-medium text-gray-800">직급</span> | {userInfo.rank?.rankName || '-'}
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col">
            <span className="text-xl font-bold text-gray-900">일반 회원</span>
            <p className="mt-6 text-sm text-gray-500 leading-relaxed">
              기업 기능을 이용하시려면 기업 회원으로 가입해주세요.
            </p>
          </div>
        )}
      </div>
    </section>
    );
};
