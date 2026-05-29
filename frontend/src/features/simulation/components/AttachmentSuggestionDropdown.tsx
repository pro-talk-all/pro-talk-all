import { useRef, useState, type ReactNode } from 'react';
import { Paperclip } from 'lucide-react';
import { useClickOutside } from '@/shared/hooks/use-click-outside';

interface AttachmentSuggestionDropdownProps {
    value: string[];
    suggestions: string[];
    onChange: (files: string[]) => void;
    className: string;
    menuClassName: string;
    headerText: string;
    emptyText: string;
    renderTrigger: (isOpen: boolean, toggleOpen: () => void) => ReactNode;
}

export const AttachmentSuggestionDropdown = ({
    value,
    suggestions,
    onChange,
    className,
    menuClassName,
    headerText,
    emptyText,
    renderTrigger,
}: AttachmentSuggestionDropdownProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useClickOutside(dropdownRef, () => setIsOpen(false), isOpen);

    const toggleOpen = () => setIsOpen((current) => !current);

    const handleSelect = (file: string) => {
        if (!value.includes(file)) {
            onChange([...value, file]);
        }
        setIsOpen(false);
    };

    return (
        <div className={className} ref={dropdownRef}>
            {renderTrigger(isOpen, toggleOpen)}

            {isOpen && (
                <div className={menuClassName}>
                    <div className="px-3 py-2 border-b border-gray-100 text-xs font-semibold text-gray-500">
                        {headerText}
                    </div>
                    {suggestions.length > 0 ? (
                        <ul>
                            {suggestions.map((file, index) => (
                                <li
                                    key={`${file}-${index}`}
                                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-700 flex items-center gap-2"
                                    onClick={() => handleSelect(file)}
                                >
                                    <Paperclip className="w-3.5 h-3.5 text-gray-400" />
                                    <span className="truncate">{file}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="px-3 py-4 text-center text-sm text-gray-500">
                            {emptyText}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
