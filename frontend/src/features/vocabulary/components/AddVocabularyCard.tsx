
interface AddVocabularyCardProps {
  onClick: () => void;
}

export const AddVocabularyCard = ({onClick}: AddVocabularyCardProps) => {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center w-full h-[340px] bg-[#f3f4f6] border-2 border-dashed border-gray-300 rounded-xl hover:bg-gray-200 hover:border-gray-400 transition-all duration-200 cursor-pointer group"
      aria-label="단어장 추가하기"
    >
      <div className="w-8 h-8 flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={3}
          stroke="currentColor"
          className="w-6 h-6 text-black group-hover:scale-110 transition-transform "
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
      </div>

    </button>
  )
}
