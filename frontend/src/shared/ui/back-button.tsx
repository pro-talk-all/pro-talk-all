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
      className="flex items-center gap-1 text-gray-600 hover:text-gray-900
                text-sm font-medium bg-gray-100 px-3 py-1.5 rounded-lg
                border border-gray-200 transition-colors"
    >
      <ArrowLeft className="w-4 h-4" />
      돌아가기
    </button>
  );

};
