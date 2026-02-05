import { X } from 'lucide-react';

export interface OjtCertificateData {
  employeeName: string;
  companyName: string;
  issuedAt: string;
  certificationId: string;
  policyId: string;
  finalScore: number;
}

interface OjtCertificationModalProps {
  isOpen: boolean;
  data: OjtCertificateData | null;
  onClose: () => void;
}

const formatDate = (iso: string) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '-';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
};

export function OjtCertificationModal({ isOpen, data, onClose }: OjtCertificationModalProps) {
  if (!isOpen || !data) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="relative w-full max-w-3xl rounded-2xl border-[10px] border-[#d6b36a] bg-[#fffaf0] shadow-2xl overflow-hidden">
          <div className="absolute top-4 right-4">
            <button
              onClick={onClose}
              className="rounded-full p-2 text-gray-500 hover:bg-black/5 hover:text-gray-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-10 md:p-14 text-center">
            <p className="text-sm tracking-[0.25em] text-[#8a6a2f] font-semibold">CERTIFICATE</p>
            <h2 className="mt-2 text-4xl font-black text-[#5a4420]">수료 인증서</h2>
            <div className="mt-6 h-[1px] w-40 mx-auto bg-[#d6b36a]" />

            <p className="mt-8 text-gray-700 leading-8 text-lg">
              <span className="font-bold text-[#5a4420]">{data.employeeName}</span> 님은
              <br />
              {data.companyName} 온보딩(OJT) 과정을 성실히 이수하였기에
              <br />
              본 인증서를 수여합니다.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 text-left text-sm">
              <div className="rounded-lg border border-[#e8d5a9] bg-white/70 px-4 py-3">
                <p className="text-gray-500">발급일</p>
                <p className="font-bold text-[#5a4420]">{formatDate(data.issuedAt)}</p>
              </div>
              <div className="rounded-lg border border-[#e8d5a9] bg-white/70 px-4 py-3">
                <p className="text-gray-500">최종 점수</p>
                <p className="font-bold text-[#5a4420]">{data.finalScore}점</p>
              </div>
              <div className="rounded-lg border border-[#e8d5a9] bg-white/70 px-4 py-3">
                <p className="text-gray-500">정책 ID</p>
                <p className="font-bold text-[#5a4420] break-all">{data.policyId}</p>
              </div>
              <div className="rounded-lg border border-[#e8d5a9] bg-white/70 px-4 py-3">
                <p className="text-gray-500">인증서 번호</p>
                <p className="font-bold text-[#5a4420] break-all">{data.certificationId}</p>
              </div>
            </div>

            <p className="mt-10 text-[#7a6031] font-bold text-lg">{data.companyName}</p>
          </div>
        </div>
      </div>
    </>
  );
}
