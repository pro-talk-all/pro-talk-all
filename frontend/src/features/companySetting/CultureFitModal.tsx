import { useState } from "react";

interface CultureFitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (text: string) => void;
}

export function CultureFitModal({ isOpen, onClose, onSubmit }: CultureFitModalProps) {
  const [text, setText] = useState<string>("");

  const handleSubmit = () => {
    onSubmit(text);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="w-[480px] bg-white rounded-2xl p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        {/* 타이틀 */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-bold text-lg">컬쳐핏 등록</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700">✕</button>
        </div>

        {/* 입력 폼 */}
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="컬쳐핏을 작성해주세요..."
          className="w-full h-40 p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
        />

        <button
          onClick={handleSubmit}
          className="w-full mt-4 py-3.5 px-4 rounded-lg border border-transparent shadow-sm text-lg font-bold text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-200"
        >
          등록
        </button>
      </div>
    </div>
  );
}




