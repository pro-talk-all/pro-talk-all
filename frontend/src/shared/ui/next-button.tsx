import { ChevronRight } from "lucide-react";

interface NextButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export const NextButton = ({ onClick, disabled }: NextButtonProps) => {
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
      <ChevronRight className="h-8 w-8" strokeWidth={3} />
    </button>
  );
};
