import type { Vocabulary } from "@features/vocabulary/types/vocabulary.types.ts";

interface CompanyVocabularyCardProps {
  data: Vocabulary;
  onEdit: (id: string) => void;
  // onDelete: (id: string) => void; // Future use
}

export const CompanyVocabularyCard = ({ data, onEdit }: CompanyVocabularyCardProps) => {
  const { id, title, wordCount, creator } = data;

  return (
    <article
      className="relative flex flex-col justify-between w-[240px] h-[280px] p-6 rounded-xl transition-all duration-300 border bg-white border-gray-200 hover:shadow-lg hover:-translate-y-0.5"
    >
      {/* 상단 정보 */}
      <div>
        <h3 className="text-xl font-bold mb-2 text-gray-900 line-clamp-2 break-keep">
          {title}
        </h3>
        <p className="text-xs font-medium text-gray-500 mb-4">
          Created by {creator}
        </p>
        <span className="bg-gray-100 text-gray-600 px-2.5 py-0.5 text-xs font-semibold rounded-md">
          {wordCount} 단어
        </span>
      </div>

      {/* 하단 버튼 */}
      <div className="flex flex-col gap-2">
        <button
          onClick={() => onEdit(id)}
          className="w-full py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          수정하기
        </button>
        <button
          // onClick={() => onDelete(id)}
          disabled
          className="w-full py-2 bg-gray-200 text-gray-500 rounded-lg font-semibold cursor-not-allowed"
          title="삭제 기능은 현재 지원되지 않습니다."
        >
          삭제하기
        </button>
      </div>
    </article>
  );
};