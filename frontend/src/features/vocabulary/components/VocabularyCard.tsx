
import type {Vocabulary} from "@features/vocabulary/types/vocabulary.types.ts";

interface  VocabularyCardPops {
  data: Vocabulary;
  onClick: (id: string) => void;
}

export const VocabularyCard = ({ data, onClick }: VocabularyCardPops) => {
  const { id, title, creator, status, progress, score } = data;

  const percentage = Math.round((progress.current / progress.total) * 100);

  return (
    <article
      onClick={() => onClick(id)}
      className="flex flex-col justify-between w-[240px] h-[340px] p-6 bg-white rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 border border-gray-100 cursor-pointer group"
    >
      {/* 상단 정보 */}
      <div>
        <h3 className="text-[28px] font-bold text-gray-900 mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-[12px] text-gray-500 font-medium">
          created by {creator}
        </p>
      </div>

      <div className="mt-4">
        {status === 'learning' ? (
          <div className="w-full">
            <div className="flex justify-between items-center mb-1">
              <div className="w-full h-8 bg-gray-100 rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-blue-200 absolute top-0 left-0 rounded-l-full"
                  style={{ width: `${percentage}%` }}
                />
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <span className="text-xs font-bold text-gray-800">
                    {progress.current} / {progress.total}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {/*<div className="text-2xl font-bold text-gray-900">*/}
            {/*  {score ?? 0}점*/}
            {/*</div>*/}
            <div className="w-full flex items-center justify-center py-2.5 bg-[#1e40af] text-white text-sm font-semibold rounded-full ">
              학습 완료
            </div>

          </div>
        )}






     </div>
    </article>
  )

}
