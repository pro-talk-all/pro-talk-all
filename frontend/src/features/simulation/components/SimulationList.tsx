import { useState } from 'react';
import { Pencil } from 'lucide-react';
import type { Simulation, SimulationCategory } from '../types/simulation.types';
import { SimulationCard } from './SimulationCard';
import { SIMULATION_CATEGORY_OPTIONS } from '../model/categories';
import { PageHeader } from '@/shared/ui/page-header';
import { SegmentedFilter } from '@/shared/ui/segmented-filter';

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

    return (
        <div className="w-full">
            <div className="flex flex-col mb-8">
                <PageHeader title="시뮬레이션 리스트" icon={<Pencil />} />

                <div className="flex items-center justify-between">
                    <p className="text-p-gray-6 font-medium">시뮬레이션 스크립트를 선택하세요.</p>

                    <SegmentedFilter
                        value={selectedCategory}
                        options={SIMULATION_CATEGORY_OPTIONS}
                        clearValue="all"
                        onValueChange={setSelectedCategory}
                        buttonClassName="px-5 py-2"
                    />
                </div>
            </div>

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
