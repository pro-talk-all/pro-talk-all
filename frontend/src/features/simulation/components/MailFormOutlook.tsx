import { useRef, useState, useEffect } from 'react';
import { ChevronDown, Type, Image as ImageIcon, Paperclip, Trash2, MoreHorizontal, X } from 'lucide-react';
import { EmailRecipientInput } from '@/features/simulation/components/EmailRecipientInput';
import { AttachmentInput } from '@/features/simulation/components/AttachmentInput';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import type { MailFormProps } from '@/features/simulation/types/component.types';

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

    const contentRef = useRef<HTMLTextAreaElement>(null);
    const [showAttachmentDropdown, setShowAttachmentDropdown] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowAttachmentDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleAttachmentSelect = (file: string) => {
        if (!attachmentFiles.includes(file)) {
            setAttachmentFiles([...attachmentFiles, file]);
        }
        setShowAttachmentDropdown(false);
    };

    return (
        <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="w-full mx-auto animate-in fade-in duration-200">
                <div className="bg-white rounded-md shadow-lg border border-gray-200 overflow-hidden flex flex-col min-h-[600px] font-sans">
                    {/* Header Toolbar - Outlook Style */}
                    <div className="bg-white px-4 py-2 flex items-center justify-between border-b border-gray-200 sticky top-0 z-10">
                        <div className="flex items-center gap-2">
                            <div className="flex items-center">
                                <button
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
                                <button className="bg-[#0078D4] hover:bg-[#106ebe] text-white px-2 h-8 rounded-r-sm border-l border-white/20 flex items-center justify-center">
                                    <ChevronDown className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="flex items-center gap-1 ml-2 text-gray-600 relative" ref={dropdownRef}>
                                <button
                                    className={`flex items-center gap-1 px-3 py-1.5 hover:bg-gray-100 rounded-sm text-sm ${showAttachmentDropdown ? 'bg-gray-100' : ''}`}
                                    onClick={() => setShowAttachmentDropdown(!showAttachmentDropdown)}
                                >
                                    <Paperclip className="w-4 h-4" />
                                    <span>Attach</span>
                                    <ChevronDown className="w-3 h-3" />
                                </button>

                                {/* Attachment Dropdown */}
                                {showAttachmentDropdown && (
                                    <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                                        <div className="px-3 py-2 border-b border-gray-100 text-xs font-semibold text-gray-500">
                                            Suggested Attachments
                                        </div>
                                        {attachmentSuggestions.length > 0 ? (
                                            <ul>
                                                {attachmentSuggestions.map((file, index) => (
                                                    <li
                                                        key={index}
                                                        className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-700 flex items-center gap-2"
                                                        onClick={() => handleAttachmentSelect(file)}
                                                    >
                                                        <Paperclip className="w-3.5 h-3.5 text-gray-400" />
                                                        <span className="truncate">{file}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <div className="px-3 py-4 text-center text-sm text-gray-500">
                                                No suggestions available
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Form Area */}
                    <div className="flex-1 flex flex-col p-4">
                        {/* To */}
                        <div className="flex items-start border-b border-gray-200 min-h-[40px] relative group">
                            <button className="px-4 py-2 text-sm text-gray-600 font-medium hover:bg-gray-100/50 mt-0.5 border border-transparent hover:border-gray-200 rounded-sm transition-colors">
                                To
                            </button>
                            <div className="flex-1 ml-2">
                                <EmailRecipientInput
                                    label=""
                                    value={to}
                                    onChange={setTo}
                                    suggestions={suggestions}
                                    placeholder={recipientPlaceholder || ''}
                                    exclude={[...to, ...cc, ...bcc]}
                                    customStyles={{
                                        container: "w-full",
                                        input: "text-sm py-2",
                                        chip: "bg-[#E1DFDD] text-[#323130] rounded-full px-2 py-0.5 text-sm flex items-center gap-1",
                                        list: "mt-1 shadow-lg border border-gray-200"
                                    }}
                                />
                            </div>
                        </div>

                        {/* Cc/Bcc - Always visible as requested */}
                        <div className="flex items-start border-b border-gray-200 min-h-[40px]">
                            <button className="px-4 py-2 text-sm text-gray-600 font-medium hover:bg-gray-100/50 mt-0.5 border border-transparent hover:border-gray-200 rounded-sm transition-colors">
                                Cc
                            </button>
                            <div className="flex-1 ml-2">
                                <EmailRecipientInput
                                    label=""
                                    value={cc}
                                    onChange={setCc}
                                    suggestions={suggestions}
                                    placeholder={ccPlaceholder || ''}
                                    exclude={[...to, ...cc, ...bcc]}
                                    customStyles={{
                                        container: "w-full",
                                        input: "text-sm py-2",
                                        chip: "bg-[#E1DFDD] text-[#323130] rounded-full px-2 py-0.5 text-sm flex items-center gap-1",
                                    }}
                                />
                            </div>
                        </div>
                        <div className="flex items-start border-b border-gray-200 min-h-[40px]">
                            <button className="px-4 py-2 text-sm text-gray-600 font-medium hover:bg-gray-100/50 mt-0.5 border border-transparent hover:border-gray-200 rounded-sm transition-colors">
                                Bcc
                            </button>
                            <div className="flex-1 ml-2">
                                <EmailRecipientInput
                                    label=""
                                    value={bcc}
                                    onChange={setBcc}
                                    suggestions={suggestions}
                                    placeholder={bccPlaceholder || ''}
                                    exclude={[...to, ...cc, ...bcc]}
                                    customStyles={{
                                        container: "w-full",
                                        input: "text-sm py-2",
                                        chip: "bg-[#E1DFDD] text-[#323130] rounded-full px-2 py-0.5 text-sm flex items-center gap-1",
                                    }}
                                />
                            </div>
                        </div>

                        {/* Subject */}
                        <div className="flex items-center border-b border-gray-200 py-2">
                            <input
                                className="w-full bg-transparent border-0 focus:ring-0 px-3 text-lg font-semibold text-gray-800 placeholder-gray-500 outline-none"
                                type="text"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                placeholder="Add a subject"
                            />
                        </div>

                        {/* Attachments Input */}
                        <div className="py-2 px-3 border-b border-gray-100">
                            <AttachmentInput
                                label=""
                                value={attachmentFiles}
                                onChange={setAttachmentFiles}
                                suggestions={attachmentSuggestions}
                                placeholder="Attachment"
                                maxItems={1}
                                customStyles={{
                                    container: "w-full",
                                    input: "text-sm",
                                    chip: "bg-white border shadow-sm rounded-sm px-2 py-1 text-sm flex items-center gap-2 text-[#0078D4]",
                                }}
                            />
                        </div>

                        {/* Editor Area */}
                        <div className="flex-1 py-4 px-2 overflow-y-auto">
                            <textarea
                                ref={contentRef}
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
