import React, { useEffect, useState } from 'react';
import { X, Mail, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { simulationApi, type SimulationResultDetailResponseDto } from '@/features/simulation/api/simulationApi';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface SimulationDetailModalProps {
    simulAttemptId: string;
    onClose: () => void;
}

export const SimulationDetailModal: React.FC<SimulationDetailModalProps> = ({ simulAttemptId, onClose }) => {
    const [detail, setDetail] = useState<SimulationResultDetailResponseDto | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                setIsLoading(true);
                const data = await simulationApi.getSimulationDetail(simulAttemptId);
                setDetail(data || null);
            } catch (error) {
                console.error("Failed to fetch simulation detail:", error);
            } finally {
                setIsLoading(false);
            }
        };

        if (simulAttemptId) {
            fetchDetail();
        }
    }, [simulAttemptId]);

    if (!simulAttemptId) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50/50">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">시뮬레이션 상세 결과</h2>
                        <p className="text-sm text-gray-500 mt-1">
                            {isLoading ? '로딩 중...' : detail ? detail.userSubject : '기록을 불러올 수 없습니다.'}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 bg-gray-50/30">
                    {isLoading ? (
                        <div className="flex items-center justify-center h-64">
                            <LoadingSpinner size="lg" />
                        </div>
                    ) : detail ? (
                        <div className="space-y-8">

                            {/* Score Section */}
                            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
                                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Score</span>
                                <div className="mt-2 text-5xl font-black text-primary">{detail.score}</div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Left Column: Scenario & User Input */}
                                <div className="space-y-6">
                                    {/* Scenario Info */}
                                    <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                                        <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                                            <FileText className="w-5 h-5 text-blue-500" />
                                            시나리오 정보
                                        </h3>
                                        <div className="space-y-3 text-sm">
                                            <div className="flex justify-between py-2 border-b border-gray-50">
                                                <span className="text-gray-500">보내는 사람</span>
                                                <span className="font-medium text-gray-900">{detail.recipientRole} {detail.senderEmail}</span>
                                            </div>
                                            <p className="text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg mt-2">
                                                {detail.description}
                                            </p>
                                        </div>
                                    </section>

                                    {/* User Input Email */}
                                    <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                                        <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                                            <Mail className="w-5 h-5 text-indigo-500" />
                                            작성한 메일
                                        </h3>
                                        <div className="space-y-4">
                                            <div className="bg-gray-50 rounded-lg p-4 space-y-2 border border-gray-100">
                                                <div className="grid grid-cols-[80px_1fr] items-baseline gap-2 text-sm">
                                                    <span className="font-semibold text-gray-500">받는사람:</span>
                                                    <span className="text-gray-900">
                                                        {detail.recipientRole} {detail.userRecipients || detail.senderEmail}
                                                    </span>
                                                </div>
                                                {detail.userCc && (
                                                    <div className="grid grid-cols-[80px_1fr] items-baseline gap-2 text-sm">
                                                        <span className="font-semibold text-gray-500">참조:</span>
                                                        <span className="text-gray-700">{detail.userCc}</span>
                                                    </div>
                                                )}
                                                {detail.userBcc && (
                                                    <div className="grid grid-cols-[80px_1fr] items-baseline gap-2 text-sm">
                                                        <span className="font-semibold text-gray-500">숨은참조:</span>
                                                        <span className="text-gray-700">{detail.userBcc}</span>
                                                    </div>
                                                )}
                                                <div className="grid grid-cols-[80px_1fr] items-baseline gap-2 text-sm">
                                                    <span className="font-semibold text-gray-500">제목:</span>
                                                    <span className="font-medium text-gray-900">{detail.userSubject}</span>
                                                </div>
                                                {detail.attachmentTitle && (
                                                    <div className="grid grid-cols-[80px_1fr] items-baseline gap-2 text-sm">
                                                        <span className="font-semibold text-gray-500">첨부파일:</span>
                                                        <span className="text-blue-600 flex items-center gap-1">
                                                            <div className="w-4 h-4 border border-blue-200 rounded flex items-center justify-center bg-blue-50 text-[10px]">📎</div>
                                                            {detail.attachmentTitle}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Content */}
                                            <div className="space-y-1">
                                                <label className="text-xs font-semibold text-gray-400 uppercase ml-1">Content</label>
                                                <div className="bg-white rounded-lg p-4 text-gray-800 text-sm whitespace-pre-wrap leading-relaxed border border-gray-200 min-h-[120px]">
                                                    {detail.inputContent}
                                                </div>
                                            </div>
                                        </div>
                                    </section>
                                </div>

                                {/* Right Column: AI Analysis & Requirements */}
                                <div className="space-y-6">
                                    {/* Score Radar Chart */}
                                    <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                                        <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                                            점수 상세 정보
                                        </h3>
                                        {detail.evaluationScore ? (
                                            <div className="h-[250px] w-full flex items-center justify-center -ml-4">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={[
                                                        { subject: '이해력', A: detail.evaluationScore.scoreComprehension, fullMark: 100 },
                                                        { subject: '정확도', A: detail.evaluationScore.scoreAccuracy, fullMark: 100 },
                                                        { subject: '공적 매너', A: detail.evaluationScore.scoreEtiquette, fullMark: 100 },
                                                        { subject: '표현력', A: detail.evaluationScore.scoreExpression, fullMark: 100 },
                                                        { subject: '명확도', A: detail.evaluationScore.scoreClarity, fullMark: 100 },
                                                    ]}>
                                                        <PolarGrid stroke="#e5e7eb" />
                                                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12, fontWeight: 600 }} />
                                                        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                                                        <Radar
                                                            name="Score"
                                                            dataKey="A"
                                                            stroke="#4f46e5"
                                                            strokeWidth={2}
                                                            fill="#6366f1"
                                                            fillOpacity={0.4}
                                                        />
                                                    </RadarChart>
                                                </ResponsiveContainer>
                                            </div>
                                        ) : (
                                            <div className="flex items-center justify-center h-[200px] text-gray-400 text-sm">
                                                상세 점수 정보가 없습니다.
                                            </div>
                                        )}
                                    </section>

                                    {/* AI Feedback */}
                                    <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                                        <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                                            <AlertCircle className="w-5 h-5 text-orange-500" />
                                            AI 피드백
                                        </h3>
                                        <div className="space-y-3">
                                            {detail.feedbackReasons.map((feedback, idx) => (
                                                <div key={idx} className="flex gap-3 bg-orange-50/50 p-3 rounded-lg border border-orange-100">
                                                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold shrink-0">
                                                        {idx + 1}
                                                    </span>
                                                    <p className="text-sm text-gray-700 leading-snug">{feedback}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                            <AlertCircle className="w-12 h-12 mb-3 opacity-20" />
                            <p>상세 정보를 찾을 수 없습니다.</p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-colors font-medium text-sm"
                    >
                        닫기
                    </button>
                </div>
            </div>
        </div>
    );
};
