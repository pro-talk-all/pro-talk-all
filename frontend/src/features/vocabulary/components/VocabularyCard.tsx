
import type {Vocabulary} from "@features/vocabulary/types/vocabulary.types.ts";
import { Award } from "lucide-react";

interface  VocabularyCardPops {
  data: Vocabulary;
  onClick: (id: string) => void;
}

export const VocabularyCard = ({ data, onClick }: VocabularyCardPops) => {
  const { subId, id, title, creator, status, progress, isCompany, completionCriteria } = data;

  const percentage = Math.round((progress.current / progress.total) * 100);
  const isPerfect = progress.current === progress.total;

  const isCompleted = isCompany && completionCriteria !== undefined && progress.current >= completionCriteria;

  const progressTextColor =
    isCompany || !isPerfect
      ? "text-p-blue-primary"
      : "text-white";

  return (
    <article
      onClick={() => onClick(id)}
      className={`relative flex flex-col justify-between w-[240px] h-[340px] p-6 rounded-xl transition-all duration-300 cursor-pointer group border
        ${isCompany
          ? "bg-p-blue-primary border-p-blue-primary text-white hover:shadow-lg hover:-translate-y-0.5"
          : "bg-white border-gray-100 hover:shadow-lg hover:-translate-y-0.5"
        }
      `}
    >
      {isCompleted && (
        <div
          className="
            absolute top-3 right-3
            w-8 h-8
            flex items-center justify-center
            rounded-full
            bg-white
            text-p-blue-primary
            shadow-md
          "
        >
          <Award className="w-4 h-4" />
        </div>
      )}

      {/* 상단 정보 */}
      <div>
        <p
          className={`text-[12px] font-medium mb-2
            ${isCompany ? "text-blue-100" : "text-gray-500"}
          `}
        >
          created by {creator}
        </p>
        <h3 className={`text-[28px] font-bold mb-3 line-clamp-2 break-keep break-words
           ${isCompany ? "text-white" : "text-gray-900"}
          `}
        >
          {title}
        </h3>
      </div>
      <div className="flex flex-col gap-3">

        {isCompany && completionCriteria !== undefined && (
          <div className="w-full h-8 flex items-center justify-start">
            <div
              className=" w-1/2 py-1 text-[10pt] font-light rounded-full text-center text-white border border-white">
              수료 기준 : {completionCriteria}
            </div>
          </div>
        )}

          <div className="w-full h-8 bg-gray-100 rounded-full overflow-hidden relative">
            {/* 진행 바 */}
            <div
              className={`h-full absolute top-0 left-0 rounded-l-full transition-all
                 ${isCompany
                    ? isCompleted
                      ? "bg-white"
                      : "bg-blue-200"
                    : isPerfect
                      ? "bg-p-blue-primary"
                      : "bg-blue-200"
                  }
              `}
              style={{ width: `${percentage}%` }}
            />

            {/* 텍스트 */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <span
                className={`text-xs font-bold
                  ${progressTextColor}
                `}
              >
              {progress.current} / {progress.total}
            </span>
            </div>
        </div>
      </div>

    </article>
  )

}
