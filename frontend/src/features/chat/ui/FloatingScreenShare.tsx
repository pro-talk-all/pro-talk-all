import { useEffect, useRef } from 'react';
import { Maximize2, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useScreenShareStore } from '../model/useScreenShareStore';

const ADMIN_CHAT_PATH_PREFIX = '/app/admin/chat/';

export const FloatingScreenShare = () => {
    const isScreenSharing = useScreenShareStore((state) => state.isScreenSharing);
    const remoteStream = useScreenShareStore((state) => state.remoteStream);
    const closeConnection = useScreenShareStore((state) => state.closeConnection);
    const videoRef = useRef<HTMLVideoElement>(null);
    const location = useLocation();
    const navigate = useNavigate();

    const isAdminChatRoute = location.pathname.includes(ADMIN_CHAT_PATH_PREFIX);

    useEffect(() => {
        if (videoRef.current && remoteStream) {
            videoRef.current.srcObject = remoteStream;
        }
    }, [remoteStream, isAdminChatRoute]);

    if (!isScreenSharing || !remoteStream || isAdminChatRoute) return null;

    return (
        <div className="fixed bottom-6 right-6 w-80 bg-black rounded-xl shadow-2xl border border-gray-700 overflow-hidden z-50 animate-in slide-in-from-bottom-10 fade-in duration-300">
            <div className="relative group">
                <div className="absolute top-0 left-0 right-0 p-2 bg-gradient-to-b from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-start z-10">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-1.5 bg-black/40 hover:bg-black/60 text-white rounded-lg backdrop-blur-sm"
                        title="채팅방으로 이동"
                        aria-label="채팅방으로 이동"
                    >
                        <Maximize2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={closeConnection}
                        className="p-1.5 bg-red-500/80 hover:bg-red-600 text-white rounded-lg backdrop-blur-sm"
                        title="공유 종료"
                        aria-label="공유 종료"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-auto object-cover bg-gray-900"
                />
            </div>

            <div className="bg-gray-900 px-3 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-gray-300 font-medium">화면 공유 중...</span>
                </div>
            </div>
        </div>
    );
};
