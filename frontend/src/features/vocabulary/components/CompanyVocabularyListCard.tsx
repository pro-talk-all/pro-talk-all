import type { Vocabulary } from "../types/vocabulary.types";
import type { MouseEvent } from "react";

interface CompanyVocabularyListCardProps {
  data: Vocabulary;
  onClick: (id: string) => void;
  onEdit: (id: string) => void;
}

export const CompanyVocabularyListCard = ({
  data,
  onClick,
  onEdit,
}: CompanyVocabularyListCardProps) => {
  const { id, title, creator, wordCount, isCompany } = data;

  const handleEditClick = (e: MouseEvent) => {
    e.stopPropagation();
    onEdit(id);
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
        <div className="w-full h-8 flex items-center justify-start">
          <div className={`w-1/2 py-1 text-sm font-bold rounded-full text-center
          ${isCompany
            ? "text-white border border-white"
            : "bg-white text-p-blue-primary border border-blue-300"}`}
          >
            {wordCount} 단어
          </div>
        </div>

        <button
          onClick={handleEditClick}
          className={`w-full flex items-center justify-center py-3 text-sm font-bold rounded-full transition-colors shadow-sm
          ${isCompany
            ? "bg-white text-p-blue-primary hover:bg-blue-100"
            : "bg-p-blue-primary text-white hover:bg-p-blue-primary"
          }`}
        >
          수정하기
        </button>
      </div>
    </article>
  );
};
