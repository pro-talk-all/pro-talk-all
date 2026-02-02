
interface StatCardProps {
  title: string;
  value: string;
  unit?: string;
}

export function StatCard({ title, value, unit }: StatCardProps) {
  return (
    <div className="bg-card-light rounded-xl p-6 shadow-custom flex flex-col justify-between h-44 relative overflow-hidden transition-colors duration-200">
      <div className="z-10">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      </div>
      <div className="self-end z-10 mt-auto">
        <span className="text-5xl font-bold tracking-tight text-text-light">
          {value}
          {unit && <span className="text-3xl ml-1">{unit}</span>}
        </span>
      </div>
      {/* 배경 데코레이션 */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary opacity-5 rounded-full blur-2xl"></div>
    </div>
  );
}
