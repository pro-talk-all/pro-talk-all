import { FileText, Mail } from 'lucide-react';
import type { SimulationResultDetailResponseDto } from '../types/simulation.types';

interface SimulationDetailSectionProps {
  detail: SimulationResultDetailResponseDto;
}

export function ScenarioInfoCard({ detail }: SimulationDetailSectionProps) {
  return (
    <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-[340px] flex flex-col">
      <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
        <FileText className="w-5 h-5 text-blue-500" />
        시나리오 정보
      </h3>
      <div className="space-y-3 text-sm flex-1 min-h-0 flex flex-col">
        <div className="flex justify-between py-2 border-b border-gray-50">
          <span className="text-gray-500">보내는 사람</span>
          <span className="font-medium text-gray-900">{detail.recipientRole} {detail.senderEmail}</span>
        </div>
        <p className="text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-lg mt-2 flex-1 overflow-y-auto">
          {detail.description}
        </p>
      </div>
    </section>
  );
}

export function WrittenMailCard({ detail }: SimulationDetailSectionProps) {
  return (
    <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
        <Mail className="w-5 h-5 text-indigo-500" />
        작성한 메일
      </h3>
      <div className="space-y-4">
        <div className="bg-gray-50 rounded-lg p-4 space-y-2 border border-gray-100">
          <div className="grid grid-cols-[80px_1fr] items-baseline gap-2 text-sm">
            <span className="font-semibold text-gray-500">받는사람:</span>
            <span className="text-gray-900">
              {detail.recipientRole} {detail.userRecipients || detail.senderEmail}
            </span>
          </div>
          {detail.userCc && (
            <div className="grid grid-cols-[80px_1fr] items-baseline gap-2 text-sm">
              <span className="font-semibold text-gray-500">참조:</span>
              <span className="text-gray-700">{detail.userCc}</span>
            </div>
          )}
          {detail.userBcc && (
            <div className="grid grid-cols-[80px_1fr] items-baseline gap-2 text-sm">
              <span className="font-semibold text-gray-500">숨은참조:</span>
              <span className="text-gray-700">{detail.userBcc}</span>
            </div>
          )}
          <div className="grid grid-cols-[80px_1fr] items-baseline gap-2 text-sm">
            <span className="font-semibold text-gray-500">제목:</span>
            <span className="font-medium text-gray-900">{detail.userSubject}</span>
          </div>
          {detail.attachmentTitle && (
            <div className="grid grid-cols-[80px_1fr] items-baseline gap-2 text-sm">
              <span className="font-semibold text-gray-500">첨부파일:</span>
              <span className="text-blue-600 flex items-center gap-1">
                <div className="w-4 h-4 border border-blue-200 rounded flex items-center justify-center bg-blue-50 text-[10px]">📎</div>
                {detail.attachmentTitle}
              </span>
            </div>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-400 uppercase ml-1">Content</label>
          <div className="bg-white rounded-lg p-4 text-gray-800 text-sm whitespace-pre-wrap leading-relaxed border border-gray-200 min-h-[120px]">
            {detail.inputContent}
          </div>
        </div>
      </div>
    </section>
  );
}
