// 시뮬레이션 리스트 컴포넌트
import { useState } from 'react';
import type { Simulation, SimulationCategory } from '../types/simulation.types';
import { SimulationCard } from './SimulationCard';
import { Button } from "@/shared/ui/button";
import { ButtonGroup } from "@/shared/ui/button-group";

interface SimulationListProps {
    simulations: Simulation[];
    onSelect?: (id: string) => void;
}

export const SimulationList = ({ simulations, onSelect }: SimulationListProps) => {
    const [selectedCategory, setSelectedCategory] = useState<SimulationCategory>('all');

    const filteredSimulations = simulations.filter((sim) => {
        if (selectedCategory === 'all') return true;
        return sim.category === selectedCategory;
    });

    const categories: { key: SimulationCategory; label: string }[] = [
        { key: 'STUDENT', label: '대학생활' },
        { key: 'NEW_EMPLOYEE', label: '신입사원' },
        { key: 'COMPANY', label: '회사생활' },
    ];

    return (
        <div className="w-full">
            {/* 상단 헤더 영역 */}
            <div className="flex flex-col gap-6 mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shadow-inner">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">시뮬레이션 리스트</h1>
                </div>

                {/* 필터 및 설명 */}
                <div className="flex items-center justify-between">
                    <p className="text-gray-700 font-medium">시뮬레이션 스크립트를 선택하세요.</p>

                    <ButtonGroup className="p-1 rounded-xl bg-gray-200">
                        {categories.map((cat) => {
                            const isSelected = selectedCategory === cat.key;
                            return (
                                <Button
                                    key={cat.key}
                                    onClick={() => setSelectedCategory(isSelected ? 'all' : cat.key)}
                                    variant="ghost"
                                    className={`px-5 py-2 text-sm font-bold transition-all h-auto ${isSelected
                                        ? 'bg-[#5B85EA] text-white shadow-md hover:bg-[#4a70d0] hover:text-white'
                                        : 'text-gray-500 hover:text-gray-700 bg-transparent'
                                        }`}
                                >
                                    {cat.label}
                                </Button>
                            );
                        })}
                    </ButtonGroup>
                </div>
            </div>

            {/* 카드 리스트 */}
            <div className="space-y-5">
                {filteredSimulations.map((simulation) => (
                    <SimulationCard
                        key={simulation.id}
                        simulation={simulation}
                        onClick={onSelect}
                    />
                ))}
            </div>
        </div>
    );
};
