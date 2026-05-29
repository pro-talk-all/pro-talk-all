import { EmailRecipientInput } from './EmailRecipientInput';
import type { MailFormProps } from '../types/component.types';

interface OutlookRecipientRowProps {
    label: string;
    value: string[];
    onChange: (emails: string[]) => void;
    suggestions: MailFormProps['suggestions'];
    placeholder?: string;
    excludedRecipients: string[];
    showFullListStyle?: boolean;
}

const OUTLOOK_RECIPIENT_STYLES = {
    container: 'w-full',
    input: 'text-sm py-2',
    chip: 'bg-[#E1DFDD] text-[#323130] rounded-full px-2 py-0.5 text-sm flex items-center gap-1',
};

const OUTLOOK_RECIPIENT_WITH_LIST_STYLES = {
    ...OUTLOOK_RECIPIENT_STYLES,
    list: 'mt-1 shadow-lg border border-gray-200',
};

export function OutlookRecipientRow({
    label,
    value,
    onChange,
    suggestions,
    placeholder,
    excludedRecipients,
    showFullListStyle = false,
}: OutlookRecipientRowProps) {
    return (
        <div className="flex items-start border-b border-gray-200 min-h-[40px] relative group">
            <button
                type="button"
                className="px-4 py-2 text-sm text-gray-600 font-medium hover:bg-gray-100/50 mt-0.5 border border-transparent hover:border-gray-200 rounded-sm transition-colors"
            >
                {label}
            </button>
            <div className="flex-1 ml-2">
                <EmailRecipientInput
                    label=""
                    value={value}
                    onChange={onChange}
                    suggestions={suggestions}
                    placeholder={placeholder || ''}
                    exclude={excludedRecipients}
                    customStyles={
                        showFullListStyle
                            ? OUTLOOK_RECIPIENT_WITH_LIST_STYLES
                            : OUTLOOK_RECIPIENT_STYLES
                    }
                />
            </div>
        </div>
    );
}
