
interface ProgressBarProps {
  current: number;
  total: number;
  isFinished?: boolean;
}

export const ProgressBar = ({ current, total, isFinished = false }: ProgressBarProps) => {
  const progress = Math.round((current / total) * 100);

  return (
    <div className="w-full flex flex-col items-center">
      <div className="flex justify-center items-center px-1 mb-2">
        <span className="text-lg font-black text-p-blue-primary">
          {isFinished ? total : current}
          <span className="text-gray-300 font-medium"> / {total}</span>
        </span>
      </div>

      <div className="w-full max-w-[520px] h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-p-blue-primary transition-all duration-500 ease-out shadow-[0_0_12px_rgba(37,99,235,0.4)]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
