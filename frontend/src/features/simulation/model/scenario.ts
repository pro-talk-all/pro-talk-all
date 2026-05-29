import { toSimulationCategory } from './categories';
import type { ScenarioResponseDto, Simulation } from '../types/simulation.types';

export const mapScenarioToSimulation = (scenario: ScenarioResponseDto): Simulation => ({
  id: scenario.scenarioId,
  type: 'mail',
  category: toSimulationCategory(scenario.category),
  title: scenario.title,
  description: scenario.description,
  score: scenario.score > 0 ? scenario.score : undefined,
  isCompleted: scenario.score > 0,
  isInProgress: false,
});
