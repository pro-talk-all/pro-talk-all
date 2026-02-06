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
  const { id, title, creator, wordCount, isCompany } = data;

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click event
    if (isSubscribed && onUnsubscribe) {
      onUnsubscribe();
    } else if (!isSubscribed && onSubscribe) {
      onSubscribe();
    }
  };

  return (
    <article
      onClick={() => onClick(id)}
      className={`flex flex-col justify-between w-[240px] h-[340px] p-6 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group
      border
      ${isCompany
          ? "bg-p-blue-primary border-p-blue-primary text-white hover:shadow-lg hover:-translate-y-0.5"
          : "bg-white border-gray-100 text-gray-900 hover:shadow-lg hover:-translate-y-0.5"
        }
      `}
    >
      <div>
        <p className={`text-[12px] font-medium mb-2
        ${isCompany ? "text-blue-100" : "text-gray-500"}
        `}
        >
          created by {creator}
        </p>
        <h3 className={`text-[28px] font-bold mb-3 line-clamp-2 break-keep break-words
        ${isCompany ? "text-white" : "text-gray-900 group-hover:text-p-blue-primary"}
        `}
        >
          {title}
        </h3>
      </div>

      <div className="flex flex-col gap-3">
        {/* 단어 수 표시 */}
        <div className="w-full h-8 flex items-center justify-start">
          <div className={`w-1/2 py-1 text-sm font-bold rounded-full text-center
          ${isCompany
              ? "text-white border border-white"
              : "bg-white text-p-blue-primary border border-blue-300"}`}
          >
            {wordCount} 단어
          </div>
        </div>

        {/* 추가하기/제거하기 버튼 */}
        <button
          onClick={handleButtonClick}
          className={`w-full flex items-center justify-center py-3 text-sm font-bold rounded-full transition-colors shadow-sm ${isSubscribed
            ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            : isCompany
              ? 'bg-white text-p-blue-primary hover:bg-blue-100'
              : 'bg-p-blue-primary text-white hover:bg-p-blue-primary'
            }`}
        >
          {isSubscribed ? '구독취소' : '구독하기'}
        </button>
      </div>
    </article>
  );
};
