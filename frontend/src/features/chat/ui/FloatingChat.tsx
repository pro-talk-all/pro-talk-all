import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { MessageSquare, Monitor, Send, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/features/auth';
import { cn } from '@/shared/lib/class-name';
import { getChatDisplayMessage, getChatMessageKey } from '../model/messages';
import { useChatStore } from '../model/useChatStore';
import { useScreenShareStore } from '../model/useScreenShareStore';
import type { ChatMessage } from '../model/types';

function FloatingChatTrigger({ onOpen }: { onOpen: () => void }) {
    return (
        <div className="fixed bottom-24 right-6 z-50 animate-in fade-in slide-in-from-bottom-4">
            <div className="relative group">
                <button
                    onClick={onOpen}
                    className="w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105"
                    aria-label="채팅 열기"
                >
                    <MessageSquare className="w-6 h-6" />
                </button>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
                </span>
            </div>
        </div>
    );
}

function FloatingChatMessage({ message, userName }: { message: ChatMessage; userName?: string }) {
    const displayMessage = getChatDisplayMessage(message);

    if (displayMessage.kind === 'hidden') return null;

    if (displayMessage.kind === 'system') {
        return (
            <div className="text-center my-2">
                <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full">
                    {displayMessage.text}
                </span>
            </div>
        );
    }

    const chatMessage = displayMessage.message;
    const isMe = chatMessage.sender === userName;

    return (
        <div className={cn('flex flex-col', isMe ? 'items-end' : 'items-start')}>
            <div
                className={cn(
                    'px-3 py-2 rounded-xl max-w-[85%] break-words shadow-sm border',
                    isMe
                        ? 'bg-blue-600 text-white border-blue-600 rounded-tr-none'
                        : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 border-gray-100 dark:border-gray-600 rounded-tl-none'
                )}
            >
                {chatMessage.message}
            </div>
        </div>
    );
}

export const FloatingChat = () => {
    const messages = useChatStore((state) => state.messages);
    const sendMessage = useChatStore((state) => state.sendMessage);
    const connected = useChatStore((state) => state.connected);
    const userInfo = useAuthStore((state) => state.userInfo);
    const isScreenSharing = useScreenShareStore((state) => state.isScreenSharing);
    const location = useLocation();
    const navigate = useNavigate();

    const [inputValue, setInputValue] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const shouldShow = isScreenSharing && !location.pathname.includes('/chat');

    useEffect(() => {
        if (isOpen && chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isOpen]);

    if (!shouldShow) return null;

    const handleSendMessage = () => {
        if (!inputValue.trim() || !connected) return;
        sendMessage(inputValue);
        setInputValue('');
    };

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handleSendMessage();
        }
    };

    if (!isOpen) {
        return <FloatingChatTrigger onOpen={() => setIsOpen(true)} />;
    }

    return (
        <div className="fixed bottom-24 right-6 z-50 w-80 h-96 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4">
            <div className="p-3 bg-blue-600 text-white flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-2">
                    <Monitor className="w-4 h-4" />
                    <span className="font-semibold text-sm">상담 채팅</span>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => navigate('/app/chat')}
                        className="text-xs bg-white/20 hover:bg-white/30 px-2 py-1 rounded transition-colors"
                    >
                        크게 보기
                    </button>
                    <button onClick={() => setIsOpen(false)} aria-label="채팅 닫기">
                        <X className="w-5 h-5 hover:text-blue-200 transition-colors" />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-gray-900/20 text-sm">
                {messages.map((message, index) => (
                    <FloatingChatMessage
                        key={getChatMessageKey(message, index)}
                        message={message}
                        userName={userInfo?.name}
                    />
                ))}
                <div ref={chatEndRef} />
            </div>

            <div className="p-3 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
                <div className="relative flex items-center bg-gray-100 dark:bg-gray-900 rounded-xl px-2">
                    <input
                        className="w-full bg-transparent border-none text-sm py-2 px-1 focus:ring-0 placeholder-gray-400"
                        placeholder="메시지 입력..."
                        value={inputValue}
                        onChange={(event) => setInputValue(event.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button
                        onClick={handleSendMessage}
                        disabled={!connected}
                        className="p-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg ml-1 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="메시지 전송"
                    >
                        <Send className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
};
