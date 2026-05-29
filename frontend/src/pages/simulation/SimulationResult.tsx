import type { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    getSimulationResultRouteState,
    getSimulationScoreFeedback,
    type SimulationResponseDto,
} from '@/features/simulation';
import { formatKoreanDateTimeValue } from '@/shared/lib/date';

function MissingSimulationResult({ onBack }: { onBack: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="text-red-600">결과 데이터를 찾을 수 없습니다.</div>
            <button
                type="button"
                onClick={onBack}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
                목록으로 돌아가기
            </button>
        </div>
    );
}

function MailMetaRow({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="flex items-center gap-4">
            <span className="w-16 text-sm font-bold text-gray-800 dark:text-gray-200">{label}</span>
            <div className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full text-sm text-gray-700 dark:text-gray-300">
                {children}
            </div>
        </div>
    );
}

function SimulationReplySection({
    result,
    formattedDate,
}: {
    result: SimulationResponseDto;
    formattedDate: string;
}) {
    return (
        <section className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 mb-8 border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="space-y-4 mb-6">
                <MailMetaRow label="보낸사람">
                    {result.senderName} &lt;{result.recipientEmail}&gt;
                </MailMetaRow>
                <MailMetaRow label="받는사람">{result.recipient}</MailMetaRow>
                {result.userCc && <MailMetaRow label="참조">{result.userCc}</MailMetaRow>}
                {result.userBcc && <MailMetaRow label="숨은참조">{result.userBcc}</MailMetaRow>}
                {result.attachmentTitle && (
                    <div className="flex items-center gap-4">
                        <span className="w-16 text-sm font-bold text-gray-800 dark:text-gray-200">
                            첨부파일
                        </span>
                        <div className="bg-blue-50 border border-blue-200 px-3 py-1 rounded-full text-sm text-blue-700 flex items-center gap-1">
                            <span>📎</span> {result.attachmentTitle}
                        </div>
                    </div>
                )}
                <div className="pl-20 text-sm text-gray-400 dark:text-gray-500">
                    {formattedDate}
                </div>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-xl p-8 text-gray-700 dark:text-gray-300 leading-relaxed">
                <p className="mb-6 font-medium">Re: {result.userSubject}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                    {result.content}
                </p>
            </div>
        </section>
    );
}

function SimulationAnalysisSection({
    result,
    analysisMessage,
    onBack,
}: {
    result: SimulationResponseDto;
    analysisMessage: string;
    onBack: () => void;
}) {
    return (
        <section className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold text-gray-900">AI 분석 리포트</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
                    <p className="text-sm font-semibold text-gray-500 mb-3">
                        {result.recipient} 님의 매너 점수
                    </p>
                    <div className="flex items-end gap-3">
                        <span className="text-5xl font-black text-p-blue-primary">{result.score}</span>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
                    <p className="text-sm font-semibold text-gray-500 mb-3">총평</p>
                    <p className="text-lg font-bold text-gray-900 leading-relaxed">{analysisMessage}</p>
                </div>
            </div>

            {result.improvementList.length > 0 && (
                <div>
                    <p className="text-sm font-semibold text-gray-500 mb-3">AI 피드백</p>
                    <div className="space-y-3">
                        {result.improvementList.map((feedback, index) => (
                            <div
                                key={feedback}
                                className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 px-4 py-3 flex items-start gap-3"
                            >
                                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-p-blue-primary text-xs font-bold text-white">
                                    {index + 1}
                                </span>
                                <p className="text-sm font-medium text-gray-800 leading-relaxed">
                                    {feedback}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="mt-8 flex justify-center">
                <button
                    type="button"
                    onClick={onBack}
                    className="px-6 py-3 bg-p-blue-primary text-white font-bold rounded-lg hover:bg-blue-600 transition-colors"
                >
                    목록으로
                </button>
            </div>
        </section>
    );
}

export const SimulationResult = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const result = getSimulationResultRouteState(location.state);
    const navigateToSimulationList = () => navigate('/app/simulation');

    if (!result) {
        return <MissingSimulationResult onBack={navigateToSimulationList} />;
    }

    const formattedDate = formatKoreanDateTimeValue(result.createdAt);
    const analysisMessage = getSimulationScoreFeedback(result.score);

    return (
        <div>
            <div className="flex items-center gap-3 pb-8">
                <h1 className="text-2xl font-black text-gray-900 font-nexon">시뮬레이션 결과</h1>
            </div>

            <SimulationReplySection result={result} formattedDate={formattedDate} />
            <SimulationAnalysisSection
                result={result}
                analysisMessage={analysisMessage}
                onBack={navigateToSimulationList}
            />
        </div>
    );
};
