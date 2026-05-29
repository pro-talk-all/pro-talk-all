import { EmailRecipientInput } from './EmailRecipientInput';
import type { MailFormProps } from '../types/component.types';

interface RecipientRowProps {
    label: string;
    value: string[];
    onChange: (emails: string[]) => void;
    suggestions: MailFormProps['suggestions'];
    placeholder?: string;
    excludedRecipients: string[];
    variant?: 'primary' | 'default';
    showFullListStyle?: boolean;
}

const GMAIL_RECIPIENT_STYLES = {
    container: 'grid grid-cols-[80px_1fr] items-center py-1',
    input: 'text-sm',
    chip: 'bg-white border md-1 rounded-full px-2 py-0.5 text-sm shadow-sm',
};

const GMAIL_RECIPIENT_WITH_LIST_STYLES = {
    ...GMAIL_RECIPIENT_STYLES,
    list: 'mt-1 shadow-xl border-gray-100 rounded-md',
};

const NAVER_PRIMARY_RECIPIENT_STYLES = {
    container: 'border-none px-0 shadow-none bg-transparent',
    input: 'text-sm',
    chip: 'bg-[#E5F9E9] text-[#03C75A] rounded px-2 py-0.5 text-sm',
    list: 'mt-1 shadow-lg border-gray-200',
};

const NAVER_DEFAULT_RECIPIENT_STYLES = {
    container: 'border-none px-0 shadow-none bg-transparent',
    input: 'text-sm',
    chip: 'bg-gray-100 text-gray-700 rounded px-2 py-0.5 text-sm',
};

export function GmailRecipientRow({
    label,
    value,
    onChange,
    suggestions,
    placeholder,
    excludedRecipients,
    showFullListStyle = false,
}: RecipientRowProps) {
    return (
        <div className="border-b border-gray-100">
            <EmailRecipientInput
                label={label}
                value={value}
                onChange={onChange}
                suggestions={suggestions}
                placeholder={placeholder || ''}
                exclude={excludedRecipients}
                customStyles={
                    showFullListStyle
                        ? GMAIL_RECIPIENT_WITH_LIST_STYLES
                        : GMAIL_RECIPIENT_STYLES
                }
            />
        </div>
    );
}

export function NaverRecipientRow({
    label,
    value,
    onChange,
    suggestions,
    placeholder,
    excludedRecipients,
    variant = 'default',
}: RecipientRowProps) {
    const customStyles = variant === 'primary'
        ? NAVER_PRIMARY_RECIPIENT_STYLES
        : NAVER_DEFAULT_RECIPIENT_STYLES;

    return (
        <div className="grid grid-cols-[100px_1fr] items-start border-b border-gray-100 py-1">
            <label className="text-sm font-bold text-gray-700 pt-2">{label}</label>
            <div className="w-full">
                <EmailRecipientInput
                    label=""
                    value={value}
                    onChange={onChange}
                    suggestions={suggestions}
                    placeholder={placeholder || label}
                    exclude={excludedRecipients}
                    customStyles={customStyles}
                />
            </div>
        </div>
    );
}
