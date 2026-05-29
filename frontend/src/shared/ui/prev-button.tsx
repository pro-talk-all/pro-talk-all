import { ChevronLeft } from "lucide-react";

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
      <ChevronLeft className="h-8 w-8" strokeWidth={3} />
    </button>
  );
};
