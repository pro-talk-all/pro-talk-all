import { Paperclip } from 'lucide-react';
import { AttachmentInput } from './AttachmentInput';
import { AttachmentSuggestionDropdown } from './AttachmentSuggestionDropdown';
import { GmailRecipientRow } from './MailFormRecipientRows';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import { cn } from '@/shared/lib/class-name';
import type { MailFormProps } from '../types/component.types';

export const MailFormGmail = ({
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
            <div className="w-full mx-auto animate-in fade-in duration-200">
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col font-sans" style={{ minHeight: '600px' }}>
                    <div className="bg-[#F2F6FC] px-4 py-2 flex items-center justify-between border-b border-gray-200">
                        <span className="text-sm font-medium text-gray-800">새로운 메일</span>
                    </div>

                    <div className="flex-1 flex flex-col p-0">
                        <div className="px-4">
                            <GmailRecipientRow
                                label="받는 사람"
                                value={to}
                                onChange={setTo}
                                suggestions={suggestions}
                                placeholder={recipientPlaceholder}
                                excludedRecipients={excludedRecipients}
                                showFullListStyle
                            />
                            <GmailRecipientRow
                                label="참조"
                                value={cc}
                                onChange={setCc}
                                suggestions={suggestions}
                                placeholder={ccPlaceholder}
                                excludedRecipients={excludedRecipients}
                            />
                            <GmailRecipientRow
                                label="숨은 참조"
                                value={bcc}
                                onChange={setBcc}
                                suggestions={suggestions}
                                placeholder={bccPlaceholder}
                                excludedRecipients={excludedRecipients}
                            />
                            <div className="border-b border-gray-100 py-2">
                                <input
                                    className="w-full bg-transparent border-0 focus:ring-0 px-2 text-sm text-gray-900 placeholder-gray-500 outline-none"
                                    type="text"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    placeholder="제목"
                                />
                            </div>
                        </div>

                        <div className="flex-1 p-4 overflow-y-auto">
                            <textarea
                                className="w-full h-full bg-white border-0 focus:ring-0 resize-none text-gray-800 text-sm leading-relaxed outline-none font-sans"
                                placeholder=""
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                style={{ minHeight: '300px' }}
                            />
                            <div className="mt-4">
                                <AttachmentInput
                                    label=""
                                    value={attachmentFiles}
                                    onChange={setAttachmentFiles}
                                    suggestions={attachmentSuggestions}
                                    placeholder=""
                                    maxItems={1}
                                    customStyles={{
                                        container: "block",
                                        input: "hidden",
                                        chip: "bg-gray-100 border rounded inline-flex items-center gap-2 px-3 py-2 text-sm mr-2 mb-2",
                                    }}
                                />
                            </div>
                        </div>

                        <div className="px-4 py-3 flex items-center justify-between mt-auto relative">
                            <div className="flex items-center gap-1">
                                <button
                                    type="button"
                                    onClick={onSubmit}
                                    disabled={isSubmitting}
                                    className="bg-[#0B57D0] hover:bg-[#0b57d0]/90 text-white px-6 py-2 rounded-full font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1 shadow-sm mr-2"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <LoadingSpinner size="sm" className="text-white" />
                                            <span>보내기...</span>
                                        </>
                                    ) : (
                                        '보내기'
                                    )}
                                </button>
                                <AttachmentSuggestionDropdown
                                    value={attachmentFiles}
                                    suggestions={attachmentSuggestions}
                                    onChange={setAttachmentFiles}
                                    className="flex items-center text-gray-500 relative"
                                    menuClassName="absolute bottom-full left-10 mb-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50"
                                    headerText="첨부파일 선택"
                                    emptyText="추천 첨부파일이 없습니다."
                                    renderTrigger={(isOpen, toggleOpen) => (
                                        <button
                                            type="button"
                                            className={cn(
                                                'p-2 hover:bg-gray-100 rounded-full cursor-pointer',
                                                isOpen && 'bg-gray-200'
                                            )}
                                            onClick={toggleOpen}
                                        >
                                            <Paperclip className="w-5 h-5" />
                                        </button>
                                    )}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
