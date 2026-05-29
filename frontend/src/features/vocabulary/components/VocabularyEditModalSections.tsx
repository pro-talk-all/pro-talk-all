import { ArrowRight, Plus, Search, X } from 'lucide-react';
import type { WordSearchResponseDto } from '../types/vocabulary.types';

interface SearchWordPanelProps {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  words: WordSearchResponseDto[];
  isSearching: boolean;
  onAddWord: (word: WordSearchResponseDto) => void;
}

interface SelectedWordPanelProps {
  words: WordSearchResponseDto[];
  onRemoveWord: (wordId: number) => void;
}

interface VocabularyEditFooterProps {
  showRequiredCount?: boolean;
  deckReqStudyCount?: number;
  wordCount: number;
  submitLabel: string;
  onRequiredCountChange: (value: string) => void;
  onClose: () => void;
  onSave: () => void;
}

function WordSummary({ word }: { word: WordSearchResponseDto }) {
  return (
    <div className="min-w-0 flex-1 mr-3">
      <div className="font-bold text-gray-800 text-sm">{word.wordTerm}</div>
      <div className="text-xs text-gray-500 truncate">{word.wordDescription}</div>
    </div>
  );
}

export function SearchWordPanel({
  searchTerm,
  onSearchTermChange,
  words,
  isSearching,
  onAddWord,
}: SearchWordPanelProps) {
  return (
    <div className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-3 border-b border-gray-100 bg-gray-50/50 h-[52px] flex items-center">
        <div className="relative">
          <input
            type="text"
            placeholder="추가할 단어 검색..."
            value={searchTerm}
            onChange={(event) => onSearchTermChange(event.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm"
          />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {isSearching ? (
          <div className="text-center py-10 text-gray-400 text-sm">검색 중...</div>
        ) : (
          words.map((word) => (
            <div
              key={word.wordId}
              className="flex justify-between items-center p-3 hover:bg-blue-50 rounded-lg group transition-colors border border-transparent hover:border-blue-100 cursor-default"
            >
              <WordSummary word={word} />
              <button
                type="button"
                onClick={() => onAddWord(word)}
                className="shrink-0 p-1.5 bg-white text-p-blue-primary border border-blue-100 rounded-lg hover:bg-p-blue-primary hover:text-white hover:border-p-blue-primary transition-all shadow-sm"
                title="추가"
              >
                <Plus className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>
          ))
        )}
        {!isSearching && words.length === 0 && (
          <div className="py-10 text-center text-gray-400 text-sm">결과 없음</div>
        )}
      </div>
    </div>
  );
}

export function TransferIndicator() {
  return (
    <div className="flex flex-col justify-center items-center">
      <div className="bg-white p-2 rounded-full shadow-sm text-gray-300 border border-gray-200">
        <ArrowRight className="h-5 w-5" />
      </div>
    </div>
  );
}

export function SelectedWordPanel({ words, onRemoveWord }: SelectedWordPanelProps) {
  return (
    <div className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-3 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center h-[52px]">
        <h3 className="font-bold text-gray-700 text-sm ml-1">단어장 단어 목록</h3>
        <span className="bg-blue-100 text-p-blue-primary text-xs font-bold px-2 py-0.5 rounded-md">
          {words.length}개
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1 bg-blue-50/10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {words.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 text-sm gap-2 opacity-60">
            <span>단어를 추가해주세요</span>
          </div>
        ) : (
          words.map((word) => (
            <div
              key={word.wordId}
              className="flex justify-between items-center p-3 bg-white border border-gray-100 rounded-lg hover:border-red-200 hover:bg-red-50 group transition-all shadow-sm"
            >
              <WordSummary word={word} />
              <button
                type="button"
                onClick={() => onRemoveWord(word.wordId)}
                className="shrink-0 p-1.5 text-gray-300 hover:text-red-500 hover:bg-white rounded-lg transition-colors"
                title="제거"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function VocabularyEditFooter({
  showRequiredCount,
  deckReqStudyCount,
  wordCount,
  submitLabel,
  onRequiredCountChange,
  onClose,
  onSave,
}: VocabularyEditFooterProps) {
  return (
    <div className="p-5 border-t border-gray-100 bg-white flex items-center justify-between gap-3 shrink-0">
      {showRequiredCount ? (
        <div className="flex items-center gap-3">
          <label className="text-sm font-bold text-gray-600">필수 학습 단어</label>
          <input
            type="number"
            min={1}
            max={wordCount}
            value={deckReqStudyCount ?? ''}
            onChange={(event) => onRequiredCountChange(event.target.value)}
            className="w-28 px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            placeholder="개수"
          />
        </div>
      ) : (
        <div />
      )}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-6 py-3 text-gray-500 font-bold hover:bg-gray-100 rounded-xl transition-colors text-sm"
        >
          취소
        </button>
        <button
          type="button"
          onClick={onSave}
          className="px-8 py-3 bg-p-blue-primary text-white font-bold rounded-xl hover:bg-p-blue-primary transition-all shadow-lg text-sm"
        >
          {submitLabel}
        </button>
      </div>
    </div>
  );
}
