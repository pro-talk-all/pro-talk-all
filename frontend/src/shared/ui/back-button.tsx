import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface BackButtonProps {
  onClick: () => void;
}

export const BackButton = ({ onClick }: BackButtonProps) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="flex w-10 h-10 items-center gap-1 text-p-black hover:text-p-gray-5
                text-sm font-medium bg-p-gray-3 px-2 py-2 rounded-lg
                transition-colors"
    >
      <ArrowLeft className="w-6 h-6" />
    </button>
  );

};
