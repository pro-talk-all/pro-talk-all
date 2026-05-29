import { useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import { useClickOutside } from '@/shared/hooks/use-click-outside';

interface UseSuggestionInputOptions<TSuggestion> {
  value: string[];
  getSuggestions: (inputValue: string) => TSuggestion[];
  getSuggestionValue: (suggestion: TSuggestion) => string;
  onAdd: (value: string) => void;
  onRemove: (value: string) => void;
  canAddInput?: (value: string) => boolean;
}

export function useSuggestionInput<TSuggestion>({
  value,
  getSuggestions,
  getSuggestionValue,
  onAdd,
  onRemove,
  canAddInput = Boolean,
}: UseSuggestionInputOptions<TSuggestion>) {
  const [inputValue, setInputValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const suggestions = getSuggestions(inputValue);

  useClickOutside(containerRef, () => setIsOpen(false));

  const addValue = (nextValue: string) => {
    onAdd(nextValue);
    setInputValue('');
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !inputValue && value.length > 0) {
      onRemove(value[value.length - 1]);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (isOpen && suggestions.length > 0) {
        const selectedSuggestion = suggestions[Math.min(activeIndex, suggestions.length - 1)];
        addValue(getSuggestionValue(selectedSuggestion));
      } else if (inputValue && canAddInput(inputValue)) {
        addValue(inputValue);
      }
    } else if (event.key === 'ArrowDown' && suggestions.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp' && suggestions.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
    setIsOpen(true);
    setActiveIndex(0);
  };

  return {
    inputValue,
    isOpen,
    setIsOpen,
    activeIndex,
    setActiveIndex,
    suggestions,
    inputRef,
    containerRef,
    addValue,
    handleInput,
    handleKeyDown,
  };
}
