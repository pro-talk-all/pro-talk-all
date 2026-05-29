import Wave from 'react-wavify';
import { clampPercent } from '@/shared/lib/number';

interface CompanyDashboardStatCardProps {
  title: string;
  value: string;
  unit?: string;
  fillPercent?: number;
}

export function CompanyDashboardStatCard({
  title,
  value,
  unit,
  fillPercent,
}: CompanyDashboardStatCardProps) {
  const normalizedFill = clampPercent(fillPercent);

  return (
    <div className="bg-p-white rounded-xl p-6 shadow-custom flex flex-col justify-between h-44 relative overflow-hidden transition-colors duration-200">
      {fillPercent !== undefined && (
        <div
          className="absolute inset-x-0 bottom-0 pointer-events-none"
          style={{ height: `${normalizedFill}%` }}
        >
          <Wave
            fill="rgba(147, 197, 253, 0.45)"
            paused={false}
            style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '100%' }}
            options={{ height: 18, amplitude: 12, speed: 0.16, points: 4 }}
          />
          <Wave
            fill="rgba(91, 133, 234, 0.55)"
            paused={false}
            style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '100%' }}
            options={{ height: 14, amplitude: 10, speed: 0.22, points: 3 }}
          />
        </div>
      )}

      <div className="z-10">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      </div>
      <div className="self-end z-10 mt-auto">
        <span className="text-5xl font-bold tracking-tight text-text-light">
          {value}
          {unit && <span className="text-3xl ml-1">{unit}</span>}
        </span>
      </div>
    </div>
  );
}
