import _React, { useEffect, useRef } from 'react';
import { useScreenShareStore } from '@/features/chat/model/useScreenShareStore';
import { X, Maximize2 } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export const FloatingScreenShare = () => {
    const isScreenSharing = useScreenShareStore((state) => state.isScreenSharing);
    const remoteStream = useScreenShareStore((state) => state.remoteStream);
    const closeConnection = useScreenShareStore((state) => state.closeConnection);
    const videoRef = useRef<HTMLVideoElement>(null);
    const location = useLocation();
    const navigate = useNavigate();

    // Determine if we are in the chat room.
    // If we are in the chat room, we might want to HIDE this floating view
    // and let the main chat view handle it, OR we just use this ONE view for everything.
    // For simplicity and seamlessness, let's show this ONLY when NOT in the specific chat room,
    // OR we can make this the *only* renderer and position it differently?
    // User requested "PiP when navigating away". So show only when NOT in AdminChatRoom.
    const isInAdminChat = location.pathname.includes('/app/admin/chat/');

    useEffect(() => {
        if (videoRef.current && remoteStream) {
            videoRef.current.srcObject = remoteStream;
        }
    }, [remoteStream, isInAdminChat]); // Re-attach when visibility changes

    if (!isScreenSharing || !remoteStream) return null;

    // If we are in the chat room, we don't show the PiP (the page handles it),
    // UNLESS we want to remove the video from the page and only use this global one?
    // Typical pattern: The page has a "Main" video player. Use Main player when available.
    // Use PiP when not.
    if (isInAdminChat) return null;

    return (
        <div className="fixed bottom-6 right-6 w-80 bg-black rounded-xl shadow-2xl border border-gray-700 overflow-hidden z-50 animate-in slide-in-from-bottom-10 fade-in duration-300">
            <div className="relative group">
                {/* Header/Controls */}
                <div className="absolute top-0 left-0 right-0 p-2 bg-gradient-to-b from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-start z-10">
                    <button
                        onClick={() => navigate(-1)} // Or navigate to the chat room if we knew the ID
                        className="p-1.5 bg-black/40 hover:bg-black/60 text-white rounded-lg backdrop-blur-sm"
                        title="채팅방으로 이동"
                    >
                        <Maximize2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={closeConnection}
                        className="p-1.5 bg-red-500/80 hover:bg-red-600 text-white rounded-lg backdrop-blur-sm"
                        title="공유 종료"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Video */}
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-auto object-cover bg-gray-900"
                />
            </div>

            {/* Status Bar */}
            <div className="bg-gray-900 px-3 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-gray-300 font-medium">화면 공유 중...</span>
                </div>
            </div>
        </div>
    );
};
