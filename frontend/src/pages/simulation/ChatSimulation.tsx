import { useState, useEffect } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { simulationApi, type ScenarioDetailResponseDto } from '@/features/simulation/api/simulationApi';

export const ChatSimulation = () => {
    const navigate = useNavigate();
    const { scenarioId } = useParams<{ scenarioId: string }>();

    const [scenario, setScenario] = useState<ScenarioDetailResponseDto | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [inputValue, setInputValue] = useState('');
    const [messages, setMessages] = useState<{ sender: string, text: string }[]>([]);

    useEffect(() => {
        const fetchScenario = async () => {
            if (!scenarioId) {
                setError('시나리오 ID가 없습니다.');
                setIsLoading(false);
                return;
            }

            try {
                setIsLoading(true);
                const data = await simulationApi.getScenarioDetail(scenarioId);
                setScenario(data);
            } catch (err) {
                console.error('Failed to fetch scenario:', err);
                setError('시나리오를 불러오는데 실패했습니다.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchScenario();
    }, [scenarioId]);

    const handleSendMessage = () => {
        if (!inputValue.trim()) return;

        // UI update only for now
        setMessages([...messages, { sender: 'Me', text: inputValue }]);
        setInputValue('');

        // TODO: Implement actual Chat Submission or WebSocket connection
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-gray-600">시나리오를 불러오는 중...</div>
            </div>
        );
    }

    if (error || !scenario) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-red-600">{error || '시나리오를 찾을 수 없습니다.'}</div>
            </div>
        );
    }

    return (
        <div className="w-full h-full flex flex-col">
            <div className="mb-5 flex-none">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm font-medium bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    목록으로
                </button>
            </div>

            <div className="flex flex-1 gap-6 overflow-hidden">
                {/* Scenario Info (Left) */}
                <div className="w-1/3 overflow-y-auto bg-gray-100 dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-200 text-xs font-bold px-2 py-1 rounded">
                            {scenario.category}
                        </span>
                        <h2 className="text-xl font-bold text-gray-800 dark:text-white">{scenario.title}</h2>
                    </div>
                    <div className="bg-white dark:bg-card-dark rounded-lg p-6 shadow-sm border border-gray-100 dark:border-gray-600">
                        <div className="mb-6">
                            <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">제시 상황</h3>
                            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                                {scenario.description}
                            </p>
                        </div>
                        <hr className="border-gray-100 dark:border-gray-600 mb-6" />
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">요구사항</h3>
                            <ul className="text-gray-600 dark:text-gray-300 text-sm space-y-1">
                                {scenario.requirements?.map((req, index) => (
                                    <li key={index}>{req}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Chat Interface (Right) */}
                <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col">
                    <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                        <h3 className="font-bold text-gray-800 dark:text-white">메신저 시뮬레이션</h3>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900/50">
                        {messages.length === 0 ? (
                            <div className="h-full flex items-center justify-center text-gray-400">
                                대화를 시작해보세요.
                            </div>
                        ) : (
                            messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.sender === 'Me' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-3 rounded-lg ${msg.sender === 'Me'
                                            ? 'bg-blue-600 text-white rounded-tr-none'
                                            : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-tl-none border border-gray-200 dark:border-gray-600'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="p-4 border-t border-gray-100 dark:border-gray-700">
                        <div className="relative flex items-center gap-2">
                            <input
                                className="w-full bg-gray-100 dark:bg-gray-900 border-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                placeholder="메시지를 입력하세요..."
                            />
                            <button
                                onClick={handleSendMessage}
                                className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
