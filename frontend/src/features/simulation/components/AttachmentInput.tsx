import { X, Check, Paperclip } from 'lucide-react';
import { cn } from '@/shared/lib/class-name';
import {
    appendLimitedUniqueString,
    filterStringSuggestions,
    removeString,
} from '../model/suggestions';
import { useSuggestionInput } from '../model/useSuggestionInput';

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
    const addFile = (fileName: string) => {
        if (maxItems && value.length >= maxItems && maxItems > 1) {
            return;
        }

        const nextValue = appendLimitedUniqueString(value, fileName, maxItems);
        if (nextValue !== value) {
            onChange(nextValue);
        }
    };

    const removeFile = (fileToRemove: string) => {
        onChange(removeString(value, fileToRemove));
    };

    const {
        inputValue,
        isOpen,
        setIsOpen,
        activeIndex,
        setActiveIndex,
        suggestions: filteredSuggestions,
        inputRef,
        containerRef,
        addValue,
        handleInput,
        handleKeyDown,
    } = useSuggestionInput({
        value,
        getSuggestions: (inputValue) => filterStringSuggestions(suggestions, inputValue, value),
        getSuggestionValue: (suggestion) => suggestion,
        onAdd: addFile,
        onRemove: removeFile,
    });

    return (
        <div
            ref={containerRef}
            className={customStyles.container || 'grid grid-cols-[100px_1fr] items-start pt-2 pb-2'}
            onClick={() => inputRef.current?.focus()}
        >
            {label && <label className="font-bold text-gray-800 dark:text-gray-200 text-sm py-1.5">{label}</label>}
            <div className="relative">
                <div className="w-full flex flex-wrap gap-2 min-h-[32px] border-b border-gray-400 dark:border-gray-500 pb-1 focus-within:border-indigo-500 dark:focus-within:border-indigo-500 transition-colors">
                    {value.map((fileName) => (
                        <span
                            key={fileName}
                            className={customStyles.chip || 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-sm bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700'}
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
                                aria-label={`${fileName} 제거`}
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

                {isOpen && filteredSuggestions.length > 0 && (
                    <div className="absolute top-full left-0 z-50 w-full mt-1 bg-white dark:bg-card-dark rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden max-h-60 overflow-y-auto">
                        <ul>
                            {filteredSuggestions.map((suggestion, index) => (
                                <li
                                    key={suggestion}
                                    className={cn(
                                        'px-4 py-2 cursor-pointer flex items-center justify-between text-sm',
                                        index === activeIndex
                                            ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-900 dark:text-indigo-100'
                                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                                    )}
                                    onClick={() => addValue(suggestion)}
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
