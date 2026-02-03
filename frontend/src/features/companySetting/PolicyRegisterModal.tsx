import { useState } from "react";

interface PolicyRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (policy: {
    year: number;
    version: string;
    requiredWordCount: number;
    requiredSimulationCount: number;
    minScore: number;
    startDate: string;
    endDate: string;
  }) => void;
}

export function PolicyRegisterModal({ isOpen, onClose, onSubmit }: PolicyRegisterModalProps) {
  const [year, setYear] = useState<number>(2026);
  const [version, setVersion] = useState<string>("v1.0");
  const [requiredWordCount, setRequiredWordCount] = useState<number>(0);
  const [requiredSimulationCount, setRequiredSimulationCount] = useState<number>(0);
  const [minScore, setMinScore] = useState<number>(0);
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  const handleSubmit = () => {
    onSubmit({ year, version, requiredWordCount, requiredSimulationCount, minScore, startDate, endDate });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-[480px] bg-white rounded-2xl p-6 shadow-xl">
        {/* 타이틀 */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-bold text-lg">새로운 정책 등록</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700">✕</button>
        </div>

        {/* 입력 폼 */}
        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="연도"
              value={year}
              onChange={e => setYear(Number(e.target.value))}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary flex-1"
            />
            <input
              type="text"
              placeholder="버전"
              value={version}
              onChange={e => setVersion(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary flex-1"
            />
          </div>
          <input
            type="number"
            placeholder="필수 단어 수"
            value={requiredWordCount}
            onChange={e => setRequiredWordCount(Number(e.target.value))}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary w-full"
          />
          <input
            type="number"
            placeholder="필수 시뮬레이션 횟수"
            value={requiredSimulationCount}
            onChange={e => setRequiredSimulationCount(Number(e.target.value))}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary w-full"
          />
          <input
            type="number"
            placeholder="최소 점수 기준"
            value={minScore}
            onChange={e => setMinScore(Number(e.target.value))}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary w-full"
          />
          <div className="flex gap-2">
            <input
              type="date"
              placeholder="시작일"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary flex-1"
            />
            <input
              type="date"
              placeholder="종료일"
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primary flex-1"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full py-2 rounded-lg bg-primary text-white font-semibold hover:bg-blue-600 transition"
          >
            등록
          </button>
        </div>
      </div>
    </div>
  );
}
