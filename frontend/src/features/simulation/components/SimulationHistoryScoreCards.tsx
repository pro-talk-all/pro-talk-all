import { AlertCircle, CheckCircle2 } from 'lucide-react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts';
import type { SimulationResultDetailResponseDto } from '../types/simulation.types';

interface SimulationDetailSectionProps {
  detail: SimulationResultDetailResponseDto;
}

export function TotalScoreCard({ detail }: SimulationDetailSectionProps) {
  return (
    <div className="bg-p-blue-primary rounded-xl p-3 pb-5 shadow-sm border border-gray-100 text-center">
      <span className="text-sm font-medium text-gray-100 uppercase tracking-wider">Total Score</span>
      <div className=" text-5xl font-black text-p-white">{detail.score}</div>
    </div>
  );
}

export function ScoreRadarCard({ detail }: SimulationDetailSectionProps) {
  const radarData = detail.evaluationScore
    ? [
        { subject: '이해력', A: detail.evaluationScore.scoreComprehension, fullMark: 100 },
        { subject: '정확도', A: detail.evaluationScore.scoreAccuracy, fullMark: 100 },
        { subject: '공적 매너', A: detail.evaluationScore.scoreEtiquette, fullMark: 100 },
        { subject: '표현력', A: detail.evaluationScore.scoreExpression, fullMark: 100 },
        { subject: '명확도', A: detail.evaluationScore.scoreClarity, fullMark: 100 },
      ]
    : [];

  return (
    <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-[340px] flex flex-col">
      <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
        <CheckCircle2 className="w-5 h-5 text-green-500" />
        점수 상세 정보
      </h3>
      {detail.evaluationScore ? (
        <div className="flex-1 min-h-0 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12, fontWeight: 600 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                name="Score"
                dataKey="A"
                stroke="#4f46e5"
                strokeWidth={2}
                fill="#6366f1"
                fillOpacity={0.4}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex items-center justify-center flex-1 text-gray-400 text-sm">
          상세 점수 정보가 없습니다.
        </div>
      )}
    </section>
  );
}

export function FeedbackCard({ detail }: SimulationDetailSectionProps) {
  return (
    <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
        <AlertCircle className="w-5 h-5 text-orange-500" />
        AI 피드백
      </h3>
      <div className="space-y-3">
        {detail.feedbackReasons.map((feedback, index) => (
          <div key={`${index}-${feedback}`} className="flex gap-3 bg-orange-50/50 p-3 rounded-lg border border-orange-100">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold shrink-0">
              {index + 1}
            </span>
            <p className="text-sm text-gray-700 leading-snug">{feedback}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
