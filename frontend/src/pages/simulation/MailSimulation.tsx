import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { simulationApi, type ScenarioDetailResponseDto, type SimulationRequestDto } from '@/features/simulation/api/simulationApi';
import { EmailRecipientInput } from '@/features/simulation/components/EmailRecipientInput';
import { AttachmentInput } from '@/features/simulation/components/AttachmentInput';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';

export const MailSimulation = () => {
    const navigate = useNavigate();
    const { scenarioId } = useParams<{ scenarioId: string }>();

    const [scenario, setScenario] = useState<ScenarioDetailResponseDto | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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
                    // Pattern: "1. Name (Role / Email): Description"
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
                    // Pattern: "- 첨부파일: Filename.ext, Filename2.ext"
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
                <div className="mb-5">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm font-medium bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        목록으로
                    </button>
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
                <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 relative">
                    <div className="space-y-4 px-2 mb-6">
                        <EmailRecipientInput
                            label="받는 사람"
                            value={to}
                            onChange={setTo}
                            suggestions={suggestions}
                            placeholder={scenario.recipientEmail || '이메일을 입력하세요'}
                            exclude={[...to, ...cc, ...bcc]}
                        />
                        <EmailRecipientInput
                            label="참조"
                            value={cc}
                            onChange={setCc}
                            suggestions={suggestions}
                            placeholder={scenario.ccEmail || '참조할 이메일을 입력하세요'}
                            exclude={[...to, ...cc, ...bcc]}
                        />
                        <EmailRecipientInput
                            label="숨은 참조"
                            value={bcc}
                            onChange={setBcc}
                            suggestions={suggestions}
                            placeholder={scenario.bccEmail || '숨은 참조할 이메일을 입력하세요'}
                            exclude={[...to, ...cc, ...bcc]}
                        />

                        <div className="grid grid-cols-[100px_1fr] items-center pt-2">
                            <label className="font-bold text-gray-800 dark:text-gray-200 text-sm">제목</label>
                            <input
                                className="w-full bg-transparent border-b border-gray-400 dark:border-gray-500 focus:border-indigo-500 dark:focus:border-indigo-500 focus:ring-0 px-0 py-1 text-sm text-gray-800 dark:text-gray-100 outline-none"
                                type="text"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                placeholder="제목을 입력하세요"
                            />
                        </div>

                        <AttachmentInput
                            label="첨부 파일"
                            value={attachmentFiles}
                            onChange={setAttachmentFiles}
                            suggestions={attachmentSuggestions}
                            placeholder="파일명을 입력하세요"
                            maxItems={1}
                        />
                    </div>
                    <div className="bg-white dark:bg-card-dark rounded-lg p-4 shadow-inner min-h-[300px]">
                        <textarea
                            className="w-full h-full min-h-[280px] bg-transparent border-0 focus:ring-0 resize-none text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 leading-relaxed outline-none"
                            placeholder="메일 내용을 작성해 주세요"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    </div>
                </div>
                <div className="flex justify-end mt-6 pb-6">
                    <button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white px-8 py-2 rounded-lg font-bold shadow-sm transition-colors border border-gray-300 dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[100px]"
                    >
                        {isSubmitting ? (
                            <>
                                <LoadingSpinner size="sm" />
                                <span>제출 중...</span>
                            </>
                        ) : (
                            '보내기'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};
