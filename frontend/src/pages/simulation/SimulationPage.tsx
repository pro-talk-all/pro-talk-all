import { useNavigate } from 'react-router-dom';
import { SimulationList, useSimulationScenarios } from '@/features/simulation';
import { PageErrorState, PageLoadingState } from '@/shared/ui/page-state';

export const SimulationPage = () => {
    const navigate = useNavigate();
    const { simulations, isLoading, error } = useSimulationScenarios();

    const handleSelect = (id: string) => {
        const simulation = simulations.find(sim => sim.id === id);
        if (!simulation) return;

        if (simulation.type === 'mail') {
            navigate(`/app/simulation/mail/${id}`, {
                state: { category: simulation.category },
            });
        }
    };

    if (isLoading) {
        return <PageLoadingState message="시나리오를 불러오는 중..." />;
    }

    if (error) {
        return <PageErrorState message={error} />;
    }

    return (
        <div>
            <SimulationList
                simulations={simulations}
                onSelect={handleSelect}
            />
        </div>
    );
};
