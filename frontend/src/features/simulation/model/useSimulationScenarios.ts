import { useEffect, useState } from 'react';
import { simulationApi } from '../api/simulationApi';
import { mapScenarioToSimulation } from './scenario';
import type { Simulation } from '../types/simulation.types';

export function useSimulationScenarios() {
  const [simulations, setSimulations] = useState<Simulation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchScenarios = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const scenarios = await simulationApi.getScenarios();
        setSimulations(scenarios.map(mapScenarioToSimulation));
      } catch {
        setError('시나리오를 불러오는데 실패했습니다.');
        setSimulations([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchScenarios();
  }, []);

  return {
    simulations,
    isLoading,
    error,
  };
}
