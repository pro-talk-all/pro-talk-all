import { ChevronDown, Paperclip } from 'lucide-react';
import { AttachmentInput } from './AttachmentInput';
import { AttachmentSuggestionDropdown } from './AttachmentSuggestionDropdown';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import type { MailFormProps } from '../types/component.types';
import { OutlookRecipientRow } from './MailFormOutlookParts';

const OUTLOOK_ATTACHMENT_STYLES = {
    container: 'w-full',
    input: 'text-sm',
    chip: 'bg-white border shadow-sm rounded-sm px-2 py-1 text-sm flex items-center gap-2 text-[#0078D4]',
};

export const MailFormOutlook = ({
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
                <div className="bg-white rounded-md border border-gray-200 overflow-hidden flex flex-col min-h-[600px] font-sans">
                    <div className="bg-white px-4 py-2 flex items-center justify-between border-b border-gray-200 sticky top-0 z-10">
                        <div className="flex items-center gap-2">
                            <div className="flex items-center">
                                <button
                                    type="button"
                                    onClick={onSubmit}
                                    disabled={isSubmitting}
                                    className="bg-[#0078D4] hover:bg-[#106ebe] text-white px-4 h-8 rounded-l-sm font-semibold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <LoadingSpinner size="sm" className="text-white" />
                                    ) : (
                                        <>
                                            <span>Send</span>
                                        </>
                                    )}
                                </button>
                                <button
                                    type="button"
                                    className="bg-[#0078D4] hover:bg-[#106ebe] text-white px-2 h-8 rounded-r-sm border-l border-white/20 flex items-center justify-center"
                                >
                                    <ChevronDown className="w-4 h-4" />
                                </button>
                            </div>

                            <AttachmentSuggestionDropdown
                                value={attachmentFiles}
                                suggestions={attachmentSuggestions}
                                onChange={setAttachmentFiles}
                                className="flex items-center gap-1 ml-2 text-gray-600 relative"
                                menuClassName="absolute top-full left-0 mt-1 w-64 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50"
                                headerText="Suggested Attachments"
                                emptyText="No suggestions available"
                                renderTrigger={(isOpen, toggleOpen) => (
                                    <button
                                        type="button"
                                        className={`flex items-center gap-1 px-3 py-1.5 hover:bg-gray-100 rounded-sm text-sm ${isOpen ? 'bg-gray-100' : ''}`}
                                        onClick={toggleOpen}
                                    >
                                        <Paperclip className="w-4 h-4" />
                                        <span>Attach</span>
                                        <ChevronDown className="w-3 h-3" />
                                    </button>
                                )}
                            />
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col p-4">
                        <OutlookRecipientRow
                            label="To"
                            value={to}
                            onChange={setTo}
                            suggestions={suggestions}
                            placeholder={recipientPlaceholder}
                            excludedRecipients={excludedRecipients}
                            showFullListStyle
                        />
                        <OutlookRecipientRow
                            label="Cc"
                            value={cc}
                            onChange={setCc}
                            suggestions={suggestions}
                            placeholder={ccPlaceholder}
                            excludedRecipients={excludedRecipients}
                        />
                        <OutlookRecipientRow
                            label="Bcc"
                            value={bcc}
                            onChange={setBcc}
                            suggestions={suggestions}
                            placeholder={bccPlaceholder}
                            excludedRecipients={excludedRecipients}
                        />

                        <div className="flex items-center border-b border-gray-200 py-2">
                            <input
                                className="w-full bg-transparent border-0 focus:ring-0 px-3 text-lg font-semibold text-gray-800 placeholder-gray-500 outline-none"
                                type="text"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                placeholder="Add a subject"
                            />
                        </div>

                        <div className="py-2 px-3 border-b border-gray-100">
                            <AttachmentInput
                                label=""
                                value={attachmentFiles}
                                onChange={setAttachmentFiles}
                                suggestions={attachmentSuggestions}
                                placeholder="Attachment"
                                maxItems={1}
                                customStyles={OUTLOOK_ATTACHMENT_STYLES}
                            />
                        </div>

                        <div className="flex-1 py-4 px-2 overflow-y-auto">
                            <textarea
                                className="w-full h-full bg-white border-0 focus:ring-0 resize-none text-gray-800 text-sm leading-relaxed outline-none font-sans"
                                placeholder=""
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                style={{ minHeight: '300px' }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
