import type { Vocabulary } from "@features/vocabulary/types/vocabulary.types.ts";


interface VocabularyListCardProps {
  data: Vocabulary;
  onClick: (id: string) => void;
  isSubscribed?: boolean;
  onSubscribe?: () => void;
  onUnsubscribe?: () => void;
}

export const VocabularyListCard = ({
  data,
  onClick,
  isSubscribed = false,
  onSubscribe,
  onUnsubscribe
}: VocabularyListCardProps) => {
  const { id, title, creator, wordCount } = data;

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click event
    if (isSubscribed && onUnsubscribe) {
      onUnsubscribe();
    } else if (!isSubscribed && onSubscribe) {
      onSubscribe();
    }
  };
  export const VocabularyListCard = ({ data, onClick }: VocabularyListCardProps) => {
    const { id, title, creator, wordCount, isCompany } = data;

    return (
      <article
        onClick={() => onClick(id)}
        className={`flex flex-col justify-between w-[240px] h-[340px] p-6 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group
      border
      ${isCompany
            ? "bg-blue-600 border-blue-600 text-white hover:shadow-lg hover:-translate-y-0.5"
            : "bg-white border-gray-100 text-gray-900 hover:shadow-lg hover:-translate-y-0.5"
          }
      `}
      >
        <div>
          <h3 className={`text-[28px] font-bold mb-3 line-clamp-2 break-keep break-words
          ${isCompany ? "text-white" : "text-gray-900 group-hover:text-blue-600"}
          `}
          >
            {title}
          </h3>
          <p className={`text-[12px] font-medium
          ${isCompany ? "text-blue-100" : "text-gray-500"}
          `}
          >
            created by {creator}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {/* 단어 수 표시 */}
          <div className="w-full h-8 flex items-center justify-start">
            <div className={`w-1/2 py-1 text-sm font-bold rounded-full text-center
            ${isCompany
                ? "text-white border border-white"
                : "bg-white text-blue-600 border border-blue-300"}
           `}
            >
              {wordCount} 단어
            </div>
          </div>

          {/* 추가하기/제거하기 버튼 */}
          <button
            onClick={handleButtonClick}
            className={`w-full flex items-center justify-center py-3 text-sm font-bold rounded-full transition-colors shadow-sm ${isSubscribed
                ? 'bg-gray-400 text-white hover:bg-gray-500'
                : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
          >
            {isSubscribed ? '제거하기' : '추가하기'}
          </button>
          {/* 추가하기 버튼 */}
          <div
            className={`w-full flex items-center justify-center h-8 py-3 text-sm font-bold rounded-full transition-colors shadow-sm
            ${isCompany
                ? "bg-white text-blue-600 hover:bg-blue-100"
                : "bg-blue-600 text-white hover:bg-blue-700"
              }
          `}
          >
            추가하기
          </div>
        </div>


      </article >

    )

  }
