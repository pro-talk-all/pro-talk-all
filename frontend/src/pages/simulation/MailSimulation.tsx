import { useState, useEffect } from 'react';
import { ArrowLeft, Monitor } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { simulationApi, type ScenarioDetailResponseDto, type SimulationRequestDto } from '@/features/simulation/api/simulationApi';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import { MailFormDefault } from '@/features/simulation/components/MailFormDefault';
import { MailFormNaver } from '@/features/simulation/components/MailFormNaver';
import { MailFormGmail } from '@/features/simulation/components/MailFormGmail';
import { MailFormOutlook } from '@/features/simulation/components/MailFormOutlook';

type Theme = 'default' | 'naver' | 'gmail' | 'outlook';

export const MailSimulation = () => {
    const navigate = useNavigate();
    const { scenarioId } = useParams<{ scenarioId: string }>();

    const [scenario, setScenario] = useState<ScenarioDetailResponseDto | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [theme, setTheme] = useState<Theme>('default');

    // Form state
    const [to, setTo] = useState<string[]>([]);
    const [cc, setCc] = useState<string[]>([]);
    const [bcc, setBcc] = useState<string[]>([]);
    const [subject, setSubject] = useState('');
    const [content, setContent] = useState('');
    const [attachmentFiles, setAttachmentFiles] = useState<string[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [startTime] = useState(Date.now());

    // Dynamic suggestions based on scenario
    const [suggestions, setSuggestions] = useState<{ email: string; name: string }[]>([]);
    const [attachmentSuggestions, setAttachmentSuggestions] = useState<string[]>([]);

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

                if (data.recipientEmail) {
                    setTo([data.recipientEmail]);
                }
                if (data.ccEmail) {
                    setCc(data.ccEmail.split(',').map(e => e.trim()));
                }
                if (data.bccEmail) {
                    setBcc(data.bccEmail.split(',').map(e => e.trim()));
                }

                if (data.instruction && data.instruction.length > 0) {
                    const fullText = data.instruction.join('\n');

                    // 1. Parse Email Suggestions
                    const extractedSuggestions: { email: string; name: string }[] = [];
                    const characterRegex = /\d+\.\s+([가-힣\w]+)\s+\(.*?\/ ([\w.@]+)\)/g;

                    let match;
                    while ((match = characterRegex.exec(fullText)) !== null) {
                        if (match[1] && match[2]) {
                            extractedSuggestions.push({
                                name: match[1],
                                email: match[2]
                            });
                        }
                    }
                    setSuggestions(extractedSuggestions);

                    // 2. Parse Attachment Suggestions
                    const attachmentMatch = fullText.match(/- 첨부파일:\s*(.+)/);
                    if (attachmentMatch && attachmentMatch[1]) {
                        const fileString = attachmentMatch[1].trim();
                        if (fileString !== '(없음)' && fileString !== '없음') {
                            const files = fileString.split(',').map(f => f.trim());
                            setAttachmentSuggestions(files);
                        } else {
                            setAttachmentSuggestions([]);
                        }
                    } else {
                        setAttachmentSuggestions([]);
                    }
                }

            } catch (err) {
                console.error('Failed to fetch scenario:', err);
                setError('시나리오를 불러오는데 실패했습니다.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchScenario();
    }, [scenarioId]);

    const handleSubmit = async () => {
        if (!scenario || !scenarioId) return;

        // Validation
        if (to.length === 0) {
            alert('받는 사람을 입력해주세요.');
            return;
        }
        if (!subject.trim()) {
            alert('제목을 입력해주세요.');
            return;
        }
        if (!content.trim() || content.trim().length < 10) {
            alert('본문 내용은 최소 10자 이상이어야 합니다.');
            return;
        }

        try {
            setIsSubmitting(true);

            // Calculate study duration in seconds
            const studyDuration = Math.floor((Date.now() - startTime) / 1000);

            const requestData: SimulationRequestDto = {
                scenarioId: scenarioId,
                userSubject: subject,
                userRecipients: to,
                userCc: cc,
                userBcc: bcc,
                inputContent: content,
                studiedAt: new Date().toISOString(),
                studyDuration: studyDuration,
                attachmentTitle: attachmentFiles.join(','), // Join files with comma
            };

            const result = await simulationApi.submitSimulation(requestData);

            // Navigate to result page with the response data
            navigate('/app/simulation/result', { state: { result } });
        } catch (err) {
            console.error('Failed to submit simulation:', err);
            alert('시뮬레이션 제출에 실패했습니다.');
        } finally {
            setIsSubmitting(false);
        }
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
        <div className="w-full">
            <div>
                <div className="mb-5 flex items-center justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm font-medium bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        목록으로
                    </button>

                    {/* Theme Selector */}
                    <div className="flex items-center gap-2">
                        <div className="text-xs font-medium text-gray-500 flex items-center gap-1">
                            <Monitor className="w-3.5 h-3.5" />
                            테마:
                        </div>
                        <select
                            value={theme}
                            onChange={(e) => setTheme(e.target.value as Theme)}
                            className="bg-white dark:bg-card-dark border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 text-sm rounded-md px-2 py-1 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none h-8 w-32 cursor-pointer"
                        >
                            <option value="default">기본</option>
                            <option value="naver">N사 메일</option>
                            <option value="gmail">G사 메일</option>
                            <option value="outlook">M사 메일</option>
                        </select>
                    </div>
                </div>

                <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 mb-6 shadow-sm border border-gray-200 dark:border-gray-700">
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
                                {scenario.instruction?.map((req, index) => (
                                    <li key={index}>{req}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {(() => {
                    const MailFormComponent = {
                        default: MailFormDefault,
                        naver: MailFormNaver,
                        gmail: MailFormGmail,
                        outlook: MailFormOutlook,
                    }[theme];

                    return (
                        <MailFormComponent
                            to={to}
                            setTo={setTo}
                            cc={cc}
                            setCc={setCc}
                            bcc={bcc}
                            setBcc={setBcc}
                            subject={subject}
                            setSubject={setSubject}
                            content={content}
                            setContent={setContent}
                            attachmentFiles={attachmentFiles}
                            setAttachmentFiles={setAttachmentFiles}
                            onSubmit={handleSubmit}
                            suggestions={suggestions}
                            attachmentSuggestions={attachmentSuggestions}
                            isSubmitting={isSubmitting}
                            recipientPlaceholder={scenario.recipientEmail}
                            ccPlaceholder={scenario.ccEmail}
                            bccPlaceholder={scenario.bccEmail}
                        />
                    );
                })()}
            </div>
        </div>
    );
};
