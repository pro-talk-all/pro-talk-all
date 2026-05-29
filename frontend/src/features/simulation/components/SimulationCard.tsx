import { Mail, MessageCircle, Phone, Play } from 'lucide-react';
import type { Simulation } from '../types/simulation.types';
import { getSimulationCategoryLabel } from '../model/categories';
import { CircularScore } from '@/shared/ui/circular-score';

const SIMULATION_TYPE_ICONS = {
    mail: Mail,
    chat: MessageCircle,
    call: Phone,
} satisfies Record<Simulation['type'], typeof Mail>;

interface SimulationCardProps {
    simulation: Simulation;
    onClick?: (id: string) => void;
}

export const SimulationCard = ({ simulation, onClick }: SimulationCardProps) => {
    const categoryLabel = getSimulationCategoryLabel(simulation.category);
    const TypeIcon = SIMULATION_TYPE_ICONS[simulation.type];

    return (
        <div
            className="relative rounded-[20px] p-7 shadow-sm transition-all cursor-pointer group hover:-translate-y-1 hover:shadow-lg bg-white hover:bg-[#5B85EA] border border-transparent"
            onClick={() => onClick?.(simulation.id)}
        >
            <div className="absolute left-8 right-32 top-1/2 h-px bg-white/30 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="flex items-center justify-between relative z-10">
                <div className="flex-1 pr-4">
                    <div className="flex items-center gap-2 mb-3">
                        <TypeIcon className="w-4 h-4 text-gray-500 group-hover:text-white" />

                        <span className="px-3 py-1 rounded-lg text-xs font-bold tracking-wide bg-gray-200 text-gray-600 border border-transparent group-hover:bg-white/20 group-hover:text-white group-hover:border-white/30">
                            {categoryLabel}
                        </span>
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-white">
                            {simulation.title}
                        </h3>
                    </div>

                    <p className="text-sm leading-relaxed font-medium text-gray-500 group-hover:text-blue-50">
                        {simulation.description}
                    </p>
                </div>

                <div className="flex-shrink-0 ml-4">
                    {simulation.isCompleted && simulation.score !== undefined ? (
                        <CircularScore
                            score={simulation.score}
                            size={80}
                            strokeWidth={6}
                            radius={28}
                            trackClassName="text-gray-200 group-hover:text-white/30"
                            progressClassName="text-[#5B85EA] group-hover:text-white"
                            textClassName="text-xl font-bold text-gray-900 group-hover:text-white"
                        />
                    ) : (
                        <div className="relative w-20 h-20 flex items-center justify-center">
                            <div className="w-14 h-14 border-2 border-gray-100 rounded-full flex items-center justify-center bg-gray-50">
                                <Play className="w-8 h-8 text-[#5B85EA] fill-current group-hover:drop-shadow-md" />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
