import { useRef } from 'react';
import { EmailRecipientInput } from '@/features/simulation/components/EmailRecipientInput';
import { AttachmentInput } from '@/features/simulation/components/AttachmentInput';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import type { MailFormProps } from '@/features/simulation/types/component.types';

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

    const contentRef = useRef<HTMLTextAreaElement>(null);

    return (
        <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="bg-white min-h-screen pb-10 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-600">
                {/* Header Toolbar Area - Naver Style */}
                <div className="border-b border-gray-200 px-4 py-3 top-0 bg-white z-10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <button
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

                {/* Form Area - Naver Style */}
                <div className="px-6 py-4 mx-auto">
                    <div className="space-y-1">
                        {/* Recipient Rows */}
                        <div className="grid grid-cols-[100px_1fr] items-start border-b border-gray-100 py-1">
                            <label className="text-sm font-bold text-gray-700 pt-2">받는사람</label>
                            <div className="w-full">
                                <EmailRecipientInput
                                    label=""
                                    value={to}
                                    onChange={setTo}
                                    suggestions={suggestions}
                                    placeholder={recipientPlaceholder || '받는사람'}
                                    exclude={[...to, ...cc, ...bcc]}
                                    customStyles={{
                                        container: "border-none px-0 shadow-none bg-transparent",
                                        input: "text-sm",
                                        chip: "bg-[#E5F9E9] text-[#03C75A] rounded px-2 py-0.5 text-sm",
                                        list: "mt-1 shadow-lg border-gray-200"
                                    }}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-[100px_1fr] items-start border-b border-gray-100 py-1">
                            <label className="text-sm font-bold text-gray-700 pt-2">참조</label>
                            <div className="w-full">
                                <EmailRecipientInput
                                    label=""
                                    value={cc}
                                    onChange={setCc}
                                    suggestions={suggestions}
                                    placeholder={ccPlaceholder || '참조'}
                                    exclude={[...to, ...cc, ...bcc]}
                                    customStyles={{
                                        container: "border-none px-0 shadow-none bg-transparent",
                                        input: "text-sm",
                                        chip: "bg-gray-100 text-gray-700 rounded px-2 py-0.5 text-sm",
                                    }}
                                />
                            </div>
                        </div>
                        {/* Only show BCC if there are suggestions or explicitly requested/needed, keeping simple for now, but following pattern */}
                        <div className="grid grid-cols-[100px_1fr] items-start border-b border-gray-100 py-1">
                            <label className="text-sm font-bold text-gray-700 pt-2">숨은참조</label>
                            <div className="w-full">
                                <EmailRecipientInput
                                    label=""
                                    value={bcc}
                                    onChange={setBcc}
                                    suggestions={suggestions}
                                    placeholder={bccPlaceholder || '숨은참조'}
                                    exclude={[...to, ...cc, ...bcc]}
                                    customStyles={{
                                        container: "border-none px-0 shadow-none bg-transparent",
                                        input: "text-sm",
                                        chip: "bg-gray-100 text-gray-700 rounded px-2 py-0.5 text-sm",
                                    }}
                                />
                            </div>
                        </div>

                        {/* Subject */}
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

                        {/* Attachments */}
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
                                        button: "hidden", // Hide default upload button if desired, or style it
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Editor Area */}
                    <div className="mt-4 border border-gray-300 rounded-sm min-h-[400px] shadow-sm flex flex-col">
                        {/* Fake Toolbar */}
                        <div className="bg-[#f0f2f5] border-b border-gray-300 px-3 py-2 flex items-center gap-4 text-gray-500 text-xs select-none overflow-hidden">
                            <span className="cursor-pointer hover:text-gray-800">본문</span>
                            <span className="w-px h-3 bg-gray-300"></span>
                            <span className="font-serif font-bold cursor-pointer hover:text-gray-800">T</span>
                            <span className="cursor-pointer hover:text-gray-800">10pt</span>
                            <span className="w-px h-3 bg-gray-300"></span>
                            <span className="font-bold cursor-pointer hover:text-gray-800">B</span>
                            <span className="italic cursor-pointer hover:text-gray-800 text-serif">I</span>
                            <span className="underline cursor-pointer hover:text-gray-800">U</span>
                            <span className="line-through cursor-pointer hover:text-gray-800">S</span>
                            <span className="w-px h-3 bg-gray-300"></span>
                            <span className="cursor-pointer hover:text-gray-800">왼쪽정렬</span>
                            <span className="cursor-pointer hover:text-gray-800">가운데</span>
                            {/* ... more generic toolbar icons representation */}
                        </div>

                        <textarea
                            ref={contentRef}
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
