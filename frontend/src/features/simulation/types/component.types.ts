export interface MailFormProps {
    // Data
    to: string[];
    cc: string[];
    bcc: string[];
    subject: string;
    content: string;
    attachmentFiles: string[];

    // Handlers
    setTo: (value: string[]) => void;
    setCc: (value: string[]) => void;
    setBcc: (value: string[]) => void;
    setSubject: (value: string) => void;
    setContent: (value: string) => void;
    setAttachmentFiles: (value: string[]) => void;
    onSubmit: () => void;

    // Suggestions & Metadata
    suggestions: { email: string; name: string }[];
    attachmentSuggestions: string[];
    recipientPlaceholder?: string;
    ccPlaceholder?: string;
    bccPlaceholder?: string;
    attachmentPlaceholder?: string; // Added for flexibility

    // State
    isSubmitting: boolean;
}
