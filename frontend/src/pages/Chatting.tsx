import { Send, MoreVertical, Monitor } from 'lucide-react';
import {
    getChatDisplayMessage,
    getChatMessageKey,
    useUserChatRoom,
} from '@/features/chat';

export const Chatting = () => {
    const {
        messages,
        connected,
        userInfo,
        isAuthLoading,
        inputValue,
        setInputValue,
        messagesEndRef,
        showShareModal,
        handleAcceptShare,
        handleDeclineShare,
        sendCurrentMessage,
        handleKeyPress,
    } = useUserChatRoom();

    if (isAuthLoading) {
        return <div className="p-10 text-center">로딩 중...</div>;
    }

    if (!userInfo) {
        return <div className="p-10 text-center">로그인이 필요한 서비스입니다.</div>;
    }

    return (
        <div className="flex-1 h-full bg-[#fcece6] dark:bg-gray-800 rounded-2xl shadow-sm flex flex-col overflow-hidden relative">
            <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-white dark:bg-gray-800 z-10">
                <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        1:1 상담 매니저 {connected ? <span className="text-xs text-green-500">(연결됨)</span> : <span className="text-xs text-red-500">(연결 끊김)</span>}
                        <span className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500' : 'bg-red-500'}`}></span>
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">실시간 문의 상담 • 1:1 채팅</p>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors">
                        <MoreVertical className="w-6 h-6" />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50 dark:bg-gray-900/20 scroll-smooth" id="chat-container">
                <div className="flex justify-center mb-4">
                    <span className="px-4 py-1 bg-gray-200 dark:bg-gray-700 text-xs text-gray-600 dark:text-gray-300 rounded-full">
                        이전 대화 내역
                    </span>
                </div>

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
                    const isMe = chatMessage.sender === userInfo.name;
                    return (
                        <div key={messageKey} className={`flex gap-4 max-w-3xl ${isMe ? 'ml-auto flex-row-reverse' : ''}`}>
                             <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isMe
                                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-600'
                                    : 'bg-white dark:bg-gray-700 text-gray-600'
                                }`}>
                                <span className="text-sm font-bold">{chatMessage.sender[0]}</span>
                            </div>
                            <div className={`flex flex-col gap-1 ${isMe ? 'items-end' : ''}`}>
                                <span className={`text-sm text-gray-500 dark:text-gray-400 font-medium ${isMe ? 'mr-1' : 'ml-1'}`}>
                                    {isMe ? '나' : chatMessage.sender}
                                </span>
                                <div className={`p-4 rounded-2xl shadow-sm text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-gray-600 ${isMe
                                        ? 'bg-blue-600 text-white rounded-tr-none'
                                        : 'bg-white dark:bg-gray-700 rounded-tl-none'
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
                        placeholder="문의 내용을 입력하세요..."
                        rows={1}
                        style={{ minHeight: '48px' }}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyPress}
                    ></textarea>
                    <div className="flex gap-1 self-end mb-1">
                        <button
                            className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-md transition-colors flex items-center justify-center w-10 h-10"
                            onClick={sendCurrentMessage}
                            disabled={!connected}
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {showShareModal && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-sm border border-gray-200 dark:border-gray-700 animate-in fade-in zoom-in duration-200">
                        <div className="flex flex-col items-center text-center gap-4">
                            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                                <Monitor className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">화면 공유 요청</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                    관리자가 원활한 상담을 위해<br/>화면 공유를 요청했습니다.
                                </p>
                            </div>
                            <div className="flex w-full gap-3 mt-2">
                                <button
                                    onClick={handleDeclineShare}
                                    className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors"
                                >
                                    거절
                                </button>
                                <button
                                    onClick={handleAcceptShare}
                                    className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors shadow-lg shadow-blue-600/20"
                                >
                                    수락 및 공유
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
