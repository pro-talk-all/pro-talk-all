import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SimulationList } from '@features/simulation';
import type { Simulation } from '@features/simulation';
import { simulationApi, type ScenarioResponseDto } from '@/features/simulation/api/simulationApi';

const mapScenarioToSimulation = (scenario: ScenarioResponseDto): Simulation => {
    return {
        id: scenario.scenarioId,
        type: 'mail',
        category: scenario.category.toUpperCase() as 'STUDENT' | 'NEW_EMPLOYEE' | 'COMPANY',
        title: scenario.title,
        description: scenario.description,
        score: scenario.score > 0 ? scenario.score : undefined,
        isCompleted: scenario.score > 0,
        isInProgress: false,
    };
};

export const SimulationPage = () => {
    const navigate = useNavigate();
    const [simulations, setSimulations] = useState<Simulation[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchScenarios = async () => {
            try {
                setIsLoading(true);
                const scenarios = await simulationApi.getScenarios();
                const mappedSimulations = scenarios.map(mapScenarioToSimulation);
                setSimulations(mappedSimulations);
            } catch (err) {
                console.error('Failed to fetch scenarios:', err);
                setError('시나리오를 불러오는데 실패했습니다.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchScenarios();
    }, []);

    const handleSelect = (id: string) => {
        const simulation = simulations.find(sim => sim.id === id);
        if (!simulation) return;

        if (simulation.type === 'mail') {
            navigate(`/app/simulation/mail/${id}`, {
                state: { category: simulation.category },
            });
        } else {
            // TODO: Implement other simulation types
            console.log('Other simulation types not yet implemented');
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-gray-600">시나리오를 불러오는 중...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-red-600">{error}</div>
            </div>
        );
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
