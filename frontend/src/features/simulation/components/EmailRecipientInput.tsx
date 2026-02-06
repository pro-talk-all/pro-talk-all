import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { X, Check } from 'lucide-react';

interface Suggestion {
    email: string;
    name: string;
}

interface EmailRecipientInputProps {
    value: string[];
    onChange: (emails: string[]) => void;
    // suggestions can be optional or required depending on your needs
    suggestions?: Suggestion[];
    placeholder?: string;
    label?: string; // e.g., "받는 사람", "참조"
    exclude?: string[]; // Emails to exclude from suggestions
    customStyles?: {
        container?: string;
        input?: string;
        chip?: string;
        list?: string;
    };
}

export const EmailRecipientInput = ({
    value,
    onChange,
    suggestions = [],
    placeholder = '',
    label,
    exclude = [],
    customStyles = {},
}: EmailRecipientInputProps) => {
    const [inputValue, setInputValue] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Filter suggestions based on input and exclude list
    // If exclude is provided, use it. Otherwise fall back to value (self)
    const emailsToExclude = exclude.length > 0 ? exclude : value;

    const filteredSuggestions = suggestions.filter(
        (s) =>
            !emailsToExclude.includes(s.email) &&
            (s.name.toLowerCase().includes(inputValue.toLowerCase()) ||
                s.email.toLowerCase().includes(inputValue.toLowerCase()))
    );

    // Handle outside click to close dropdown
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const addEmail = (email: string) => {
        if (!value.includes(email)) {
            onChange([...value, email]);
        }
        setInputValue('');
        setIsOpen(false);
        inputRef.current?.focus();
    };

    const removeEmail = (emailToRemove: string) => {
        onChange(value.filter((email) => email !== emailToRemove));
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !inputValue && value.length > 0) {
            // Remove last item if input is empty
            removeEmail(value[value.length - 1]);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (isOpen && filteredSuggestions.length > 0) {
                // Select active suggestion
                addEmail(filteredSuggestions[activeIndex].email);
            } else if (inputValue && isValidEmail(inputValue)) {
                // Add raw input if valid email
                addEmail(inputValue);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIndex((prev) => (prev + 1) % filteredSuggestions.length);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIndex((prev) => (prev - 1 + filteredSuggestions.length) % filteredSuggestions.length);
        } else if (e.key === 'Escape') {
            setIsOpen(false);
        }
    };

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
        setIsOpen(true);
        setActiveIndex(0);
    };

    const isValidEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    return (
        <div
            ref={containerRef}
            className={customStyles.container || "grid grid-cols-[100px_1fr] items-start"}
            onClick={() => inputRef.current?.focus()}
        >
            {label && <label className="font-bold text-gray-800 dark:text-gray-200 text-sm py-1.5">{label}</label>}
            <div className="relative">
                <div className="w-full flex flex-wrap gap-2 min-h-[32px] border-b border-gray-400 dark:border-gray-500 pb-1 focus-within:border-indigo-500 dark:focus-within:border-indigo-500 transition-colors">
                    {value.map((email) => {
                        // Find name if exists in suggestions
                        const suggestion = suggestions.find((s) => s.email === email);
                        const displayName = suggestion ? `${suggestion.name}` : email;

                        return (
                            <span
                                key={email}
                                className={customStyles.chip || "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-sm bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800"}
                            >
                                {displayName}
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeEmail(email);
                                    }}
                                    className="p-0.5 hover:bg-indigo-200 dark:hover:bg-indigo-800 rounded-full transition-colors"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </span>
                        );
                    })}
                    <input
                        ref={inputRef}
                        type="text"
                        className="flex-1 min-w-[120px] bg-transparent outline-none text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400"
                        placeholder={value.length === 0 ? placeholder : ''}
                        value={inputValue}
                        onChange={handleInput}
                        onKeyDown={handleKeyDown}
                        onFocus={() => setIsOpen(true)}
                    />
                </div>

                {/* Dropdown */}
                {isOpen && filteredSuggestions.length > 0 && (
                    <div className={customStyles.list || "absolute top-full left-0 z-50 w-full mt-1 bg-white dark:bg-card-dark rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden max-h-60 overflow-y-auto"}>
                        <ul>
                            {filteredSuggestions.map((suggestion, index) => (
                                <li
                                    key={suggestion.email}
                                    className={`px-4 py-2 cursor-pointer flex items-center justify-between text-sm ${index === activeIndex
                                        ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-900 dark:text-indigo-100'
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                                        }`}
                                    onClick={() => addEmail(suggestion.email)}
                                    onMouseEnter={() => setActiveIndex(index)}
                                >
                                    <div className="flex flex-col">
                                        <span className="font-medium">{suggestion.name}</span>
                                        <span className="text-xs text-gray-500 dark:text-gray-400">{suggestion.email}</span>
                                    </div>
                                    {value.includes(suggestion.email) && (
                                        <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};
