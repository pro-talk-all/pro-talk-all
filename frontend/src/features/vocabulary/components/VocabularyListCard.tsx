import type {Vocabulary} from "@features/vocabulary/types/vocabulary.types.ts";


interface VocabularyListCardProps {
  data: Vocabulary;
  onClick: (id: string) => void;
}

export const VocabularyListCard = ({data, onClick}: VocabularyListCardProps) => {
  const { id, title, creator, wordCount } = data;

  return (
    <article
      onClick={() => onClick(id)}
      className="flex flex-col justify-between w-[240px] h-[340px] p-6 bg-white rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 border border-gray-100 cursor-pointer group"
    >
      <div>
        <h3 className="text-[28px] font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600">
          {title}
        </h3>
        <p className="text-[12px] text-gray-500 font-medium">
          created by {creator}
        </p>
      </div>
      <div>
        <div className="mt-4">
          {/* 단어 수 표시 */}
          <div className="flex justify-between items-center mb-4 px-1">
            <span className="text-sm font-bold text-blue-600">{wordCount}단어</span>
          </div>

          {/* 추가하기 버튼 (UI만 구현) */}
          <div className="w-full flex items-center justify-center py-3 bg-blue-600 text-white text-sm font-bold rounded-full hover:bg-blue-700 transition-colors shadow-sm">
            추가하기
          </div>
        </div>
      </div>


    </article>

  )

}
