import { useCallback } from 'react';
import { Monitor } from 'lucide-react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { PageErrorState, PageLoadingState } from '@/shared/ui/page-state';
import {
    getSimulationCategoryLabel,
    getSimulationCategoryRouteState,
    getSimulationMailThemeFromValue,
    MailFormDefault,
    MailFormGmail,
    MailFormNaver,
    MailFormOutlook,
    useMailSimulation,
    type MailSimulationSubmittedResult,
} from '@/features/simulation';
import { BackButton } from '@/shared/ui/back-button';

const MAIL_FORM_COMPONENTS = {
    default: MailFormDefault,
    naver: MailFormNaver,
    gmail: MailFormGmail,
    outlook: MailFormOutlook,
};

export const MailSimulation = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { scenarioId } = useParams<{ scenarioId: string }>();
    const handleSubmitted = useCallback((result: MailSimulationSubmittedResult) => {
        navigate('/app/simulation/result', { state: { result } });
    }, [navigate]);
    const {
        scenario,
        isLoading,
        error,
        theme,
        setTheme,
        to,
        setTo,
        cc,
        setCc,
        bcc,
        setBcc,
        subject,
        setSubject,
        content,
        setContent,
        attachmentFiles,
        setAttachmentFiles,
        suggestions,
        attachmentSuggestions,
        isSubmitting,
        handleSubmit,
    } = useMailSimulation({ scenarioId, onSubmitted: handleSubmitted });

    const stateCategory = getSimulationCategoryRouteState(location.state);
    const displayCategory = scenario?.category ?? stateCategory;
    const categoryLabel = getSimulationCategoryLabel(displayCategory);
    const MailFormComponent = MAIL_FORM_COMPONENTS[theme];

    if (isLoading) {
        return <PageLoadingState message="시나리오를 불러오는 중..." />;
    }

    if (error || !scenario) {
        return <PageErrorState message={error || '시나리오를 찾을 수 없습니다.'} />;
    }

    return (
        <div className="w-full">
            <div>
                <div className="mb-5 flex items-center justify-between">
                    <BackButton onClick={() => navigate(-1)} />

                    <div className="flex items-center gap-2">
                        <div className="text-xs font-medium text-gray-500 flex items-center gap-1">
                            <Monitor className="w-3.5 h-3.5" />
                            테마:
                        </div>
                        <select
                            value={theme}
                            onChange={(e) => setTheme(getSimulationMailThemeFromValue(e.target.value, theme))}
                            className="bg-white dark:bg-card-dark border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 text-sm rounded-md pl-2 pr-8 py-1 focus:ring-2 focus:ring-p-blue-primary focus:border-p-blue-primary outline-none h-8 w-32 cursor-pointer"
                        >
                            <option value="default">기본</option>
                            <option value="naver">N사 메일</option>
                            <option value="gmail">G사 메일</option>
                            <option value="outlook">M사 메일</option>
                        </select>
                    </div>
                </div>

                <div className="bg-gray-100 rounded-xl p-6 mb-6 shadow-sm border border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                        {categoryLabel && (
                            <span className="bg-p-white border border-b border-gray-200 text-gray-700 text-sm font-bold px-3 py-1.5 rounded-md">
                                {categoryLabel}
                            </span>
                        )}
                        <h2 className="text-xl font-bold text-gray-800">{scenario.title}</h2>
                    </div>
                    <div className="bg-white rounded-lg p-6 border border-b border-gray-200">
                        <div className="mb-6">
                            <h3 className="font-bold text-gray-900 mb-2 text-lg">제시 상황</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {scenario.description}
                            </p>
                        </div>
                        <hr className="border-gray-100 mb-6" />
                        <div>
                            <h3 className="font-bold text-gray-900 mb-2 text-lg">요구사항</h3>
                            <ul className="text-gray-600 text-sm space-y-1">
                                {scenario.instruction?.map((req) => (
                                    <li key={req}>{req}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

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
            </div>
        </div>
    );
};
