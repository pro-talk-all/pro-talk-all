import React, { useEffect, useState } from 'react';
import { X, Mail, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { simulationApi, type SimulationResultDetailResponseDto } from '@/features/simulation/api/simulationApi';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';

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
                                                <span className="text-gray-500">받는 사람</span>
                                                <span className="font-medium text-gray-900">{detail.recipientRole} ({detail.senderEmail})</span>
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
                                            <div className="space-y-1">
                                                <label className="text-xs font-semibold text-gray-400 uppercase">Subject</label>
                                                <div className="text-gray-900 font-medium border-b border-gray-100 pb-2">{detail.userSubject}</div>
                                            </div>

                                            <div className="space-y-1">
                                                <label className="text-xs font-semibold text-gray-400 uppercase">Content</label>
                                                <div className="bg-gray-50 rounded-lg p-4 text-gray-700 text-sm whitespace-pre-wrap leading-relaxed border border-gray-100">
                                                    {detail.inputContent}
                                                </div>
                                            </div>

                                            {(detail.userCc || detail.userBcc || detail.attachmentTitle) && (
                                                <div className="pt-2 border-t border-gray-100 grid grid-cols-2 gap-4 text-xs">
                                                    {detail.userCc && (
                                                        <div>
                                                            <span className="text-gray-400">CC: </span>
                                                            <span className="text-gray-700">{detail.userCc}</span>
                                                        </div>
                                                    )}
                                                    {detail.userBcc && (
                                                        <div>
                                                            <span className="text-gray-400">BCC: </span>
                                                            <span className="text-gray-700">{detail.userBcc}</span>
                                                        </div>
                                                    )}
                                                    {detail.attachmentTitle && (
                                                        <div className="col-span-2">
                                                            <span className="text-gray-400">첨부파일: </span>
                                                            <span className="text-gray-700">{detail.attachmentTitle}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </section>
                                </div>

                                {/* Right Column: AI Analysis & Requirements */}
                                <div className="space-y-6">
                                    {/* Requirements Check */}
                                    <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                                        <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                                            요구사항 달성도
                                        </h3>
                                        <ul className="space-y-2">
                                            {detail.requirements.map((req, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1.5 shrink-0" />
                                                    {req}
                                                </li>
                                            ))}
                                        </ul>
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
