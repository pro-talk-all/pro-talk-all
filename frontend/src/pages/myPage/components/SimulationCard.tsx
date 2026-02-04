import React from 'react';
import { Play } from 'lucide-react';
import type { SimulationResultResponseDto } from '@/features/simulation/api/simulationApi';
import { CircularScore } from './CircularScore';

interface SimulationCardProps {
    record: SimulationResultResponseDto;
    onClick: () => void;
}

export const SimulationCard: React.FC<SimulationCardProps> = ({ record, onClick }) => {
    // 날짜 포맷팅 (YYYY-MM-DDTHH:mm:ss -> YYYY년 MM월 DD일)
    // Handle both ISO string and array format [year, month, day, ...]
    let date: Date;
    if (Array.isArray(record.createdAt)) {
        const [year, month, day, hour, minute, second] = record.createdAt as unknown as number[];
        date = new Date(year, month - 1, day, hour || 0, minute || 0, second || 0);
    } else {
        date = new Date(record.createdAt);
    }

    const formattedDate = !isNaN(date.getTime())
        ? `${date.getFullYear()}년 ${String(date.getMonth() + 1).padStart(2, '0')}월 ${String(date.getDate()).padStart(2, '0')}일`
        : '날짜 정보 없음';

    return (
        <div
            onClick={onClick}
            className="bg-card-light rounded-xl p-5 shadow-custom border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group hover:border-blue-200 transition-all cursor-pointer hover:-translate-y-1 hover:shadow-lg"
        >
            <div className="flex flex-col gap-1">
                <span className="text-sm text-gray-500">{formattedDate}</span>
                <div className="flex items-center gap-3 mt-1">
                    <span className="px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded font-medium">
                        시뮬레이션
                    </span>
                    <h4 className="font-bold text-lg text-gray-900">{record.title}</h4>
                </div>
            </div>
            <div className="flex items-center gap-6 self-end sm:self-center">
                <CircularScore score={Math.round(record.score)} size={48} />
                <button className="text-gray-300 group-hover:text-primary transition-colors">
                    <Play className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};
