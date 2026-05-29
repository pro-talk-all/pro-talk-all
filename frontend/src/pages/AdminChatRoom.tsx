import { useParams } from 'react-router-dom';
import { Send, User, Shield, Monitor } from 'lucide-react';
import {
    ADMIN_CHAT_SENDER_NAME,
    getChatDisplayMessage,
    getChatMessageKey,
    useAdminChatRoom,
} from '@/features/chat';

export const AdminChatRoom = () => {
    const { roomId } = useParams<{ roomId: string }>();
    const {
        adminUser,
        messages,
        inputValue,
        setInputValue,
        connected,
        error,
        isScreenSharing,
        videoRef,
        messagesEndRef,
        closeConnection,
        requestScreenShare,
        sendMessage,
        handleKeyPress,
    } = useAdminChatRoom(roomId);

    if (!adminUser) return <div>Loading...</div>;

    return (
        <div className="flex-1 h-full bg-white dark:bg-gray-800 rounded-2xl shadow-sm flex flex-col overflow-hidden transition-colors duration-300 relative">
            <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-white dark:bg-gray-800 z-10">
                <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        사용자 문의 응대 {connected ? <span className="text-xs text-green-500">(연결됨)</span> : <span className="text-xs text-red-500">(연결 끊김)</span>}
                        <span className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500' : 'bg-red-500'}`}></span>
                    </h3>
                </div>
                <div>
                    <button
                        onClick={requestScreenShare}
                        className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors shadow-sm"
                    >
                        <Monitor className="w-4 h-4" /> 화면 공유 요청
                    </button>
                </div>
            </div>

            {error && (
                <div className="px-6 py-2 bg-red-50 text-sm text-red-600 border-b border-red-100">
                    {error}
                </div>
            )}

            {isScreenSharing && (
                <div className="w-full bg-black p-4 flex justify-center relative group">
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="max-w-full max-h-[400px] rounded-lg border border-gray-700 shadow-2xl"
                    />
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                            onClick={closeConnection}
                            className="bg-red-500 text-white px-3 py-1 rounded text-xs"
                        >
                            종료
                        </button>
                    </div>
                </div>
            )}

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50 dark:bg-gray-900/20 scroll-smooth">
                {messages.map((message, index) => {
                    const displayMessage = getChatDisplayMessage(message);
                    const messageKey = getChatMessageKey(message, index);

                    if (displayMessage.kind === 'hidden') return null;

                    if (displayMessage.kind === 'system') {
                        return (
                            <div key={messageKey} className="flex justify-center my-4">
                                <span className="px-4 py-1.5 bg-gray-100 dark:bg-gray-800 text-xs text-gray-500 dark:text-gray-400 rounded-full border border-gray-200 dark:border-gray-700">
                                    {displayMessage.text}
                                </span>
                            </div>
                        );
                    }

                    const chatMessage = displayMessage.message;
                    const isAdmin = chatMessage.sender === ADMIN_CHAT_SENDER_NAME || chatMessage.sender === adminUser.name;
                    return (
                        <div key={messageKey} className={`flex gap-4 max-w-3xl ${isAdmin ? 'ml-auto flex-row-reverse' : ''}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${!isAdmin
                                ? 'bg-gray-200 dark:bg-gray-700 text-gray-600'
                                : 'bg-indigo-100 dark:bg-indigo-900 text-blue-600'
                                }`}>
                                {!isAdmin ? <User className="w-6 h-6" /> : <Shield className="w-6 h-6" />}
                            </div>
                            <div className={`flex flex-col gap-1 ${isAdmin ? 'items-end' : ''}`}>
                                <span className={`text-sm text-gray-500 dark:text-gray-400 font-medium ${isAdmin ? 'mr-1' : 'ml-1'}`}>
                                    {chatMessage.sender}
                                </span>
                                <div className={`p-4 rounded-2xl shadow-sm text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-gray-600 ${!isAdmin
                                    ? 'bg-white dark:bg-gray-700 rounded-tl-none'
                                    : 'bg-blue-500 text-white dark:bg-blue-600 border-none rounded-tr-none'
                                    }`}>
                                    <p className="whitespace-pre-wrap">{chatMessage.message}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-6 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
                <div className="relative flex items-end gap-2 bg-gray-100 dark:bg-gray-800 rounded-2xl p-2 border border-transparent focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
                    <textarea
                        className="w-full bg-transparent border-none text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:ring-0 resize-none py-3 max-h-32"
                        placeholder="답변 내용을 입력하세요..."
                        rows={1}
                        style={{ minHeight: '48px' }}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyPress}
                    ></textarea>
                    <div className="flex gap-1 self-end mb-1">
                        <button
                            className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-md transition-colors flex items-center justify-center w-10 h-10"
                            onClick={sendMessage}
                            disabled={!connected}
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
