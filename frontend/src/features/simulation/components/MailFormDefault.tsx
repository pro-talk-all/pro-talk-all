import { EmailRecipientInput } from '@/features/simulation/components/EmailRecipientInput';
import { AttachmentInput } from '@/features/simulation/components/AttachmentInput';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import type { MailFormProps } from '@/features/simulation/types/component.types';

export const MailFormDefault = ({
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
    onSubmit,
    suggestions,
    attachmentSuggestions,
    recipientPlaceholder,
    ccPlaceholder,
    bccPlaceholder,
    isSubmitting,
}: MailFormProps) => {
    return (
        <>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 relative">
                <div className="space-y-4 px-2 mb-6">
                    <EmailRecipientInput
                        label="받는 사람"
                        value={to}
                        onChange={setTo}
                        suggestions={suggestions}
                        placeholder={recipientPlaceholder || '이메일을 입력하세요'}
                        exclude={[...to, ...cc, ...bcc]}
                    />
                    <EmailRecipientInput
                        label="참조"
                        value={cc}
                        onChange={setCc}
                        suggestions={suggestions}
                        placeholder={ccPlaceholder || '참조할 이메일을 입력하세요'}
                        exclude={[...to, ...cc, ...bcc]}
                    />
                    <EmailRecipientInput
                        label="숨은 참조"
                        value={bcc}
                        onChange={setBcc}
                        suggestions={suggestions}
                        placeholder={bccPlaceholder || '숨은 참조할 이메일을 입력하세요'}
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
                    onClick={onSubmit}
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
        </>
    );
};
