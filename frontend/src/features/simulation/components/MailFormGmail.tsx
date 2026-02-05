import { useRef, useState, useEffect } from 'react';
import { Minus, Minimize2, X, Paperclip, Smile, Image as ImageIcon, Lock, PenTool, MoreVertical, Trash2 } from 'lucide-react';
import { EmailRecipientInput } from '@/features/simulation/components/EmailRecipientInput';
import { AttachmentInput } from '@/features/simulation/components/AttachmentInput';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import type { MailFormProps } from '@/features/simulation/types/component.types';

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
                <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden flex flex-col font-sans" style={{ minHeight: '600px' }}>
                    {/* Header - Gmail Style */}
                    <div className="bg-[#F2F6FC] px-4 py-2 flex items-center justify-between border-b border-gray-200">
                        <span className="text-sm font-medium text-gray-800">새로운 메일</span>
                    </div>

                    {/* Form Area */}
                    <div className="flex-1 flex flex-col p-0">
                        <div className="px-4">
                            <div className="border-b border-gray-100">
                                <EmailRecipientInput
                                    label="받는 사람"
                                    value={to}
                                    onChange={setTo}
                                    suggestions={suggestions}
                                    placeholder={recipientPlaceholder || ''}
                                    exclude={[...to, ...cc, ...bcc]}
                                    customStyles={{
                                        container: "grid grid-cols-[80px_1fr] items-center py-1",
                                        input: "text-sm",
                                        chip: "bg-white border md-1 rounded-full px-2 py-0.5 text-sm shadow-sm",
                                        list: "mt-1 shadow-xl border-gray-100 rounded-md"
                                    }}
                                />
                            </div>
                            <div className="border-b border-gray-100">
                                <EmailRecipientInput
                                    label="참조"
                                    value={cc}
                                    onChange={setCc}
                                    suggestions={suggestions}
                                    placeholder={ccPlaceholder || ''}
                                    exclude={[...to, ...cc, ...bcc]}
                                    customStyles={{
                                        container: "grid grid-cols-[80px_1fr] items-center py-1",
                                        input: "text-sm",
                                        chip: "bg-white border md-1 rounded-full px-2 py-0.5 text-sm shadow-sm",
                                    }}
                                />
                            </div>
                            <div className="border-b border-gray-100">
                                <EmailRecipientInput
                                    label="숨은 참조"
                                    value={bcc}
                                    onChange={setBcc}
                                    suggestions={suggestions}
                                    placeholder={bccPlaceholder || ''}
                                    exclude={[...to, ...cc, ...bcc]}
                                    customStyles={{
                                        container: "grid grid-cols-[80px_1fr] items-center py-1",
                                        input: "text-sm",
                                        chip: "bg-white border md-1 rounded-full px-2 py-0.5 text-sm shadow-sm",
                                    }}
                                />
                            </div>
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

                        {/* Editor Area */}
                        <div className="flex-1 p-4 overflow-y-auto">
                            <textarea
                                ref={contentRef}
                                className="w-full h-full bg-white border-0 focus:ring-0 resize-none text-gray-800 text-sm leading-relaxed outline-none font-sans"
                                placeholder=""
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                style={{ minHeight: '300px' }}
                            />
                            {/* Attachments Display inside content area logic if requested, but for now standard attachment input */}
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
                                        input: "hidden", // Hide input if we only want button access, but for now kept simple
                                        chip: "bg-gray-100 border rounded inline-flex items-center gap-2 px-3 py-2 text-sm mr-2 mb-2",
                                    }}
                                />
                            </div>
                        </div>

                        {/* Footer Toolbar - Gmail Style */}
                        <div className="px-4 py-3 flex items-center justify-between mt-auto relative">
                            <div className="flex items-center gap-1">
                                <button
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
                                <div className="flex items-center text-gray-500 relative" ref={dropdownRef}>

                                    {/* Attachment Button */}
                                    <span
                                        className={`p-2 hover:bg-gray-100 rounded-full cursor-pointer ${showAttachmentDropdown ? 'bg-gray-200' : ''}`}
                                        onClick={() => setShowAttachmentDropdown(!showAttachmentDropdown)}
                                    >
                                        <Paperclip className="w-5 h-5" />
                                    </span>

                                    {/* Attachment Dropdown */}
                                    {showAttachmentDropdown && (
                                        <div className="absolute bottom-full left-10 mb-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50">
                                            <div className="px-3 py-2 border-b border-gray-100 text-xs font-semibold text-gray-500">
                                                첨부파일 선택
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
                                                    추천 첨부파일이 없습니다.
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
