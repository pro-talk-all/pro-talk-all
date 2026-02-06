import { useState } from "react";
import { X } from "lucide-react";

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
  const [version, setVersion] = useState<number>(1.1);
  const [requiredWordCount, setRequiredWordCount] = useState<string>("50");
  const [requiredSimulationCount, setRequiredSimulationCount] = useState<string>("4");
  const [minScore, setMinScore] = useState<string>("70");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      year,
      version: `v${version}`,
      requiredWordCount: Number(requiredWordCount),
      requiredSimulationCount: Number(requiredSimulationCount),
      minScore: Number(minScore),
      startDate,
      endDate,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-gray-900/50 flex items-center justify-center z-50 transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 id="modal-title" className="text-xl font-bold text-gray-900">
            새로운 정책 등록
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary rounded-full p-1"
          >
            <span className="sr-only">Close</span>
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* 연도 / 버전 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="year" className="block text-sm font-medium text-gray-700">
                연도
              </label>
              <input
                id="year"
                name="year"
                type="number"
                min="2020"
                max="2100"
                placeholder="2026"
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="block w-full rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-primary focus:ring-primary text-lg py-3 px-4 shadow-sm placeholder-gray-400"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="version" className="block text-sm font-medium text-gray-700">
                버전
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-900">v</span>
                <input
                  id="version"
                  name="version"
                  type="number"
                  step="0.1"
                  min="0.1"
                  placeholder="1.0"
                  value={version}
                  onChange={(e) => setVersion(Number(e.target.value))}
                  className="block w-full rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-primary focus:ring-primary text-lg py-3 pl-8 pr-4 shadow-sm placeholder-gray-400"
                />
              </div>
            </div>
          </div>

          {/* 필수 단어 수 */}
          <div className="space-y-2">
            <label htmlFor="word_count" className="block text-sm font-medium text-gray-700">
              필수 단어 수
            </label>
            <input
              id="word_count"
              name="word_count"
              type="number"
              placeholder="0"
              value={requiredWordCount}
              onChange={(e) => setRequiredWordCount(e.target.value)}
              className="block w-full rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-primary focus:ring-primary text-lg py-3 px-4 shadow-sm placeholder-gray-400"
            />
          </div>

          {/* 필수 시뮬레이션 횟수 */}
          <div className="space-y-2">
            <label htmlFor="sim_count" className="block text-sm font-medium text-gray-700">
              필수 시뮬레이션 횟수
            </label>
            <input
              id="sim_count"
              name="sim_count"
              type="number"
              placeholder="0"
              value={requiredSimulationCount}
              onChange={(e) => setRequiredSimulationCount(e.target.value)}
              className="block w-full rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-primary focus:ring-primary text-lg py-3 px-4 shadow-sm placeholder-gray-400"
            />
          </div>

          {/* 최소 점수 기준 */}
          <div className="space-y-2">
            <label htmlFor="min_score" className="block text-sm font-medium text-gray-700">
              최소 점수 기준
            </label>
            <input
              id="min_score"
              name="min_score"
              type="number"
              placeholder="0"
              value={minScore}
              onChange={(e) => setMinScore(e.target.value)}
              className="block w-full rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-primary focus:ring-primary text-lg py-3 px-4 shadow-sm placeholder-gray-400"
            />
          </div>

          {/* 시작일 / 종료일 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="start_date" className="block text-sm font-medium text-gray-700">
                시작일
              </label>
              <input
                id="start_date"
                name="start_date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="block w-full rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-primary focus:ring-primary text-lg py-3 px-4 shadow-sm"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="end_date" className="block text-sm font-medium text-gray-700">
                종료일
              </label>
              <input
                id="end_date"
                name="end_date"
                type="date"
                placeholder="연도-월-일"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="block w-full rounded-lg border border-gray-300 bg-white text-gray-400 focus:border-primary focus:ring-primary text-lg py-3 px-4 shadow-sm"
              />
            </div>
          </div>

          {/* 등록 버튼 */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-200"
            >
              등록
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


