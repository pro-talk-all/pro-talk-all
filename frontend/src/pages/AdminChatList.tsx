import { useNavigate } from 'react-router-dom';
import { MessageSquare, User, ChevronRight } from 'lucide-react';
import { useAdminChatRooms } from '@/features/chat';

export const AdminChatList = () => {
    const navigate = useNavigate();
    const { rooms, error } = useAdminChatRooms();

    return (
        <div className="flex-1 h-full bg-white dark:bg-gray-800 rounded-2xl shadow-sm flex flex-col p-6 overflow-hidden">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-blue-500" />
                상담 요청 목록
            </h2>

            <div className="flex-1 overflow-y-auto space-y-3">
                {error ? (
                    <div className="text-center text-red-500 mt-10">{error}</div>
                ) : rooms.length === 0 ? (
                    <div className="text-center text-gray-500 mt-10">진행 중인 상담이 없습니다.</div>
                ) : (
                    rooms.map((room) => (
                        <div
                            key={room.roomId}
                            onClick={() => navigate(`/app/admin/chat/${room.roomId}`)}
                            className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all cursor-pointer border border-gray-100 dark:border-gray-700 group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-300">
                                    <User className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">{room.sender}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">{room.message}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
