import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { X, Check, Paperclip } from 'lucide-react';

interface Suggestion {
    name: string;
}

interface AttachmentInputProps {
    value: string[];
    onChange: (files: string[]) => void;
    suggestions?: string[];
    placeholder?: string;
    label?: string;
    maxItems?: number;
    customStyles?: {
        container?: string;
        input?: string;
        chip?: string;
        button?: string;
    };
}

export const AttachmentInput = ({
    value,
    onChange,
    suggestions = [],
    placeholder = '',
    label,
    maxItems,
    customStyles = {},
}: AttachmentInputProps) => {
    const [inputValue, setInputValue] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Filter suggestions based on input
    const filteredSuggestions = suggestions.filter(
        (s) =>
            !value.includes(s) &&
            s.toLowerCase().includes(inputValue.toLowerCase())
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

    const addFile = (fileName: string) => {
        if (maxItems && value.length >= maxItems) {
            // Option 1: Replace if maxItems is 1
            if (maxItems === 1) {
                onChange([fileName]);
                setInputValue('');
                setIsOpen(false);
                inputRef.current?.focus();
                return;
            }
            // Option 2: Block if maxItems > 1 (or make replacement behavior standard)
            // For now, let's just return to prevent adding more
            return;
        }

        if (!value.includes(fileName)) {
            onChange([...value, fileName]);
        }
        setInputValue('');
        setIsOpen(false);
        inputRef.current?.focus();
    };

    const removeFile = (fileToRemove: string) => {
        onChange(value.filter((file) => file !== fileToRemove));
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !inputValue && value.length > 0) {
            removeFile(value[value.length - 1]);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (isOpen && filteredSuggestions.length > 0) {
                addFile(filteredSuggestions[activeIndex]);
            } else if (inputValue) {
                addFile(inputValue);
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

    return (
        <div
            ref={containerRef}
            className={customStyles.container || "grid grid-cols-[100px_1fr] items-start pt-2 pb-2"}
            onClick={() => inputRef.current?.focus()}
        >
            {label && <label className="font-bold text-gray-800 dark:text-gray-200 text-sm py-1.5">{label}</label>}
            <div className="relative">
                <div className="w-full flex flex-wrap gap-2 min-h-[32px] border-b border-gray-400 dark:border-gray-500 pb-1 focus-within:border-indigo-500 dark:focus-within:border-indigo-500 transition-colors">
                    {value.map((fileName) => (
                        <span
                            key={fileName}
                            className={customStyles.chip || "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-sm bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700"}
                        >
                            <Paperclip className="w-3 h-3 text-gray-500" />
                            {fileName}
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removeFile(fileName);
                                }}
                                className="p-0.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </span>
                    ))}
                    {(!maxItems || value.length < maxItems) && (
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
                    )}
                </div>

                {/* Dropdown */}
                {isOpen && filteredSuggestions.length > 0 && (
                    <div className="absolute top-full left-0 z-50 w-full mt-1 bg-white dark:bg-card-dark rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden max-h-60 overflow-y-auto">
                        <ul>
                            {filteredSuggestions.map((suggestion, index) => (
                                <li
                                    key={suggestion}
                                    className={`px-4 py-2 cursor-pointer flex items-center justify-between text-sm ${index === activeIndex
                                        ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-900 dark:text-indigo-100'
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                                        }`}
                                    onClick={() => addFile(suggestion)}
                                    onMouseEnter={() => setActiveIndex(index)}
                                >
                                    <div className="flex flex-col">
                                        <span className="font-medium">{suggestion}</span>
                                    </div>
                                    {value.includes(suggestion) && (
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
