
interface PrevButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export const PrevButton = ({ onClick, disabled }: PrevButtonProps ) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        p-4 rounded-full bg-white shadow-lg border border-gray-100 transition-all
        ${disabled ? "opacity-20 cursor-not-allowed"
        : "hover:scale-110 hover:text-blue-600 text-gray-400"}
      `}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"
           viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} fill="none">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
      </svg>
    </button>
  )
}
