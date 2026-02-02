import React from 'react';
import { Edit2 } from 'lucide-react';

interface UserInfoSectionProps {
    userName: string;
}

export const UserInfoSection: React.FC<UserInfoSectionProps> = ({ userName }) => {
    return (
        <section>
            <h3 className="text-lg font-bold mb-3 text-gray-900">회원 정보</h3>
            <div className="bg-card-light rounded-xl p-8 shadow-custom border border-gray-100 relative h-48 flex flex-col justify-center">
                <div className="flex items-center gap-12">
                    <span className="text-gray-900 font-bold text-lg min-w-[3rem]">이름</span>
                    <span className="text-gray-600">{userName}</span>
                </div>
                {/* 편집 버튼 */}
                <button className="absolute bottom-4 right-4 w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors">
                    <Edit2 className="w-4 h-4" />
                </button>
            </div>
        </section>
    );
};
