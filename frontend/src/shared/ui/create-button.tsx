
interface CreateButtonProps {
  onClick: () => void;
}

export const CreateButton = ({ onClick }: CreateButtonProps) => {

  return(
    <button
      onClick={onClick}
      className="flex items-center gap-1 text-gray-600 hover:text-gray-900
                text-sm font-medium bg-gray-100 px-3 py-1.5 rounded-lg
                border border-gray-200 transition-colors"
    >
      생성하기
    </button>
  );

};
