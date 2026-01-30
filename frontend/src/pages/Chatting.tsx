import { useState } from 'react';
import { MoreVertical, Headset, PlusCircle, Send, User } from 'lucide-react';

interface Tuple {
    id: number;
    text: string;
    sender: 'admin' | 'user';
    time: string;
}

export const Chatting = () => {
    const [messages, setMessages] = useState<Tuple[]>([
        {
            id: 1,
            text: '안녕하세요. 시스템 관리자입니다.\n이용 중 불편한 점이나 문의하실 내용이 있으시면 말씀해 주세요.',
            sender: 'admin',
            time: '오전 09:00'
        }
    ]);
    const [inputValue, setInputValue] = useState('');

    const activeHandleSendMessage = () => {
        if (!inputValue.trim()) return;

        const newMessage: Tuple = {
            id: Date.now(),
            text: inputValue,
            sender: 'user',
            time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
        };

        setMessages([...messages, newMessage]);
        setInputValue('');
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            activeHandleSendMessage();
        }
    };

    return (
        <div className="flex-1 h-full bg-white dark:bg-gray-800 rounded-2xl shadow-sm flex flex-col overflow-hidden transition-colors duration-300 relative">
            <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-white dark:bg-gray-800 z-10">
                <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        시스템 관리자
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">실시간 문의 상담 • 평균 응답 시간 5분 이내</p>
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
                        오늘
                    </span>
                </div>

                {messages.map((message) => (
                    <div key={message.id} className={`flex gap-4 max-w-3xl ${message.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${message.sender === 'admin'
                                ? 'bg-indigo-100 dark:bg-indigo-900 text-blue-600'
                                : 'bg-gray-200 dark:bg-gray-700 text-gray-600'
                            }`}>
                            {message.sender === 'admin' ? <Headset className="w-6 h-6" /> : <User className="w-6 h-6" />}
                        </div>
                        <div className={`flex flex-col gap-1 ${message.sender === 'user' ? 'items-end' : ''}`}>
                            <span className={`text-sm text-gray-500 dark:text-gray-400 font-medium ${message.sender === 'user' ? 'mr-1' : 'ml-1'}`}>
                                {message.sender === 'admin' ? '시스템 관리자' : '나'}
                            </span>
                            <div className={`p-4 rounded-2xl shadow-sm text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-gray-600 ${message.sender === 'admin'
                                    ? 'bg-white dark:bg-gray-700 rounded-tl-none'
                                    : 'bg-blue-500 text-white dark:bg-blue-600 border-none rounded-tr-none'
                                }`}>
                                <p className="whitespace-pre-wrap">{message.text}</p>
                            </div>
                            <span className={`text-xs text-gray-400 ${message.sender === 'user' ? 'mr-1' : 'ml-1'}`}>
                                {message.time}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
                <div className="relative flex items-end gap-2 bg-gray-100 dark:bg-gray-800 rounded-2xl p-2 border border-transparent focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
                    <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors self-end mb-1">
                        <PlusCircle className="w-6 h-6" />
                    </button>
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
                            onClick={activeHandleSendMessage}
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};