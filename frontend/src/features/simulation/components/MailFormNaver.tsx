import { AttachmentInput } from './AttachmentInput';
import { NaverRecipientRow } from './MailFormRecipientRows';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import type { MailFormProps } from '../types/component.types';

export const MailFormNaver = ({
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
    const excludedRecipients = [...to, ...cc, ...bcc];

    return (
        <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="bg-white min-h-[640px] pb-6 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-600">
                <div className="border-b border-gray-200 px-4 py-3 top-0 bg-white z-10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={onSubmit}
                            disabled={isSubmitting}
                            className="bg-[#03C75A] hover:bg-[#02b351] text-white px-4 py-1.5 rounded-sm font-bold text-sm transition-colors border border-transparent disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1 shadow-sm"
                        >
                            {isSubmitting ? (
                                <>
                                    <LoadingSpinner size="sm" className="text-white" />
                                    <span>발송 중...</span>
                                </>
                            ) : (
                                '보내기'
                            )}
                        </button>
                    </div>
                </div>

                <div className="px-6 py-4 mx-auto">
                    <div className="space-y-1">
                        <NaverRecipientRow
                            label="받는사람"
                            value={to}
                            onChange={setTo}
                            suggestions={suggestions}
                            placeholder={recipientPlaceholder}
                            excludedRecipients={excludedRecipients}
                            variant="primary"
                        />
                        <NaverRecipientRow
                            label="참조"
                            value={cc}
                            onChange={setCc}
                            suggestions={suggestions}
                            placeholder={ccPlaceholder}
                            excludedRecipients={excludedRecipients}
                        />
                        <NaverRecipientRow
                            label="숨은참조"
                            value={bcc}
                            onChange={setBcc}
                            suggestions={suggestions}
                            placeholder={bccPlaceholder}
                            excludedRecipients={excludedRecipients}
                        />

                        <div className="grid grid-cols-[100px_1fr] items-center border-b border-gray-100 py-2">
                            <label className="text-sm font-bold text-gray-700">제목</label>
                            <input
                                className="w-full bg-transparent border-0 focus:ring-0 px-0 text-sm text-gray-900 placeholder-gray-400 outline-none"
                                type="text"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                placeholder="제목을 입력하세요"
                            />
                        </div>

                        <div className="grid grid-cols-[100px_1fr] items-start border-b border-gray-100 py-2">
                            <div className="pt-1">
                                <label className="text-sm font-bold text-gray-700">파일첨부</label>
                            </div>
                            <div className="w-full">
                                <AttachmentInput
                                    label=""
                                    value={attachmentFiles}
                                    onChange={setAttachmentFiles}
                                    suggestions={attachmentSuggestions}
                                    placeholder="PC 내 파일 첨부"
                                    maxItems={1}
                                    customStyles={{
                                        container: "border border-gray-200 rounded-sm px-3 py-1 bg-gray-50",
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 border border-gray-300 rounded-md overflow-hidden min-h-[400px] flex flex-col">
                        <div className="bg-gray-200 border-b border-gray-300 h-10" />

                        <textarea
                            className="w-full flex-1 p-4 bg-white border-0 focus:ring-0 resize-none text-gray-800 text-sm leading-relaxed outline-none"
                            placeholder=""
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            style={{ minHeight: '360px' }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
