import { useState } from 'react';
import { Edit2 } from 'lucide-react';
import { UserEditModal } from './UserEditModal';
import { PasswordConfirmModal } from './PasswordConfirmModal';
import type { UserInfo } from '@/features/auth/model/types';
import symbolBlackLogo from '@/assets/logo/symbol_black.svg';

interface UserInfoSectionProps {
  userInfo: UserInfo;
}

const LABEL_PHONE = '\uC804\uD654\uBC88\uD638';
const LABEL_BIRTH = '\uC0DD\uB144\uC6D4\uC77C';
const LABEL_JOINED = '\uAC00\uC785\uC77C\uC790';
const TYPE_COMPANY = '\uAE30\uC5C5 \uD68C\uC6D0';
const TYPE_GENERAL = '\uC77C\uBC18 \uD68C\uC6D0';
const LABEL_COMPANY = '\uC18C\uC18D\uAE30\uC5C5';
const LABEL_RANK = '\uC9C1\uAE09';
const GENERAL_DESC =
  '\uAE30\uC5C5 \uAE30\uB2A5\uC744 \uC774\uC6A9\uD558\uC2DC\uB824\uBA74 \uAE30\uC5C5 \uD68C\uC6D0\uC73C\uB85C \uAC00\uC785\uD574\uC8FC\uC138\uC694.';

export const UserInfoSection = ({ userInfo }: UserInfoSectionProps) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  const handleEditClick = () => setIsPasswordModalOpen(true);
  const handlePasswordConfirmed = () => setIsEditModalOpen(true);

  const formatJoinedDate = (dateString?: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}.${month}.${day}`;
  };

  const formatPhoneNumber = (phone?: string) => {
    if (!phone) return '-';
    const digits = phone.replace(/\D/g, '');
    if (digits.length === 11) return `${digits.slice(0, 3)} - ${digits.slice(3, 7)} - ${digits.slice(7)}`;
    if (digits.length === 10) return `${digits.slice(0, 3)} - ${digits.slice(3, 6)} - ${digits.slice(6)}`;
    return phone;
  };

  const formatBirthDate = (birth?: string) => {
    if (!birth) return '-';
    const digits = birth.replace(/\D/g, '');
    if (digits.length === 8) return `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6)}`;
    const date = new Date(birth);
    if (Number.isNaN(date.getTime())) return birth;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}.${month}.${day}`;
  };

  const mannerTemp = Number(userInfo.mannerTemp ?? 36.5);
  const mannerBarWidth = Math.max(30, Math.min(mannerTemp, 100));

  return (
    <section className="flex w-full gap-6 items-stretch">
      <div className="flex-1 relative bg-white rounded-2xl px-6 py-3 flex items-stretch gap-6 shadow-sm border border-gray-100">
        <div className="w-[52%] relative flex items-center gap-5 pr-6 border-r border-gray-200">
          <button
            className="absolute top-0 right-3 w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors"
            onClick={handleEditClick}
          >
            <Edit2 className="w-4 h-4" />
          </button>

          <div className="w-20 h-20 shrink-0 rounded-2xl bg-gray-100 border border-gray-200 flex items-center justify-center">
            <img src={symbolBlackLogo} alt="profile-symbol" className="w-10 h-10 opacity-40" />
          </div>

          <div className="flex flex-col justify-center flex-1 min-w-0">
            <span className="text-2xl font-bold text-gray-900 leading-tight truncate">{userInfo.name}</span>
            <div className="mt-3 w-full max-w-[260px]">
              <div className="relative w-full h-8 bg-gray-100 rounded-full p-1 flex items-center border border-gray-200">
                <div
                  className="h-full bg-p-blue-primary rounded-full flex items-center justify-start pl-2.5 text-[10px] text-white font-bold transition-all duration-500"
                  style={{ width: `${mannerBarWidth}%` }}
                >
                  {mannerTemp}C
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-[48%] grid grid-cols-1 gap-2 text-gray-600 content-center">
          <div className="flex items-center justify-between rounded-xl bg-gray-50 border border-gray-100 px-4 py-2 min-h-[42px]">
            <span className="font-semibold text-gray-500 text-[12px]">{LABEL_PHONE}</span>
            <span className="font-semibold text-gray-900 truncate max-w-[65%] text-right text-[13px]">{formatPhoneNumber(userInfo.phoneNumber)}</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-gray-50 border border-gray-100 px-4 py-2 min-h-[42px]">
            <span className="font-semibold text-gray-500 text-[12px]">{LABEL_BIRTH}</span>
            <span className="font-semibold text-gray-900 truncate max-w-[65%] text-right text-[13px]">{formatBirthDate(userInfo.birth)}</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-gray-50 border border-gray-100 px-4 py-2 min-h-[42px]">
            <span className="font-semibold text-gray-500 text-[12px]">{LABEL_JOINED}</span>
            <span className="font-semibold text-gray-900 truncate max-w-[65%] text-right text-[13px]">{formatJoinedDate(userInfo.createdAt)}</span>
          </div>
        </div>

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

      <div className="w-1/3 bg-white rounded-2xl shadow-sm border border-gray-100 px-6 py-4 flex flex-col justify-start">
        {userInfo.company ? (
          <>
            <div className="inline-flex w-fit px-3 py-1 rounded-full bg-p-blue-light text-p-blue-dark text-xs font-bold">
              {TYPE_COMPANY}
            </div>
            <div className="mt-4 text-sm text-gray-600 flex flex-col gap-2">
              <div className="flex items-center justify-between rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
                <span className="font-semibold text-gray-500 text-[12px]">{LABEL_COMPANY}</span>
                <span className="font-semibold text-gray-900 text-[13px] text-right truncate max-w-[65%]">
                  {userInfo.company.companyName}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
                <span className="font-semibold text-gray-500 text-[12px]">{LABEL_RANK}</span>
                <span className="font-semibold text-gray-900 text-[13px] text-right truncate max-w-[65%]">
                  {userInfo.rank?.rankName || '-'}
                </span>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col h-full">
            <div className="inline-flex w-fit px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-bold">
              {TYPE_GENERAL}
            </div>
            <div className="mt-4 rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
              <p className="text-sm text-gray-500 leading-relaxed">{GENERAL_DESC}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
