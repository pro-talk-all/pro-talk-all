import { createPortal } from 'react-dom';
import { AlertTriangle, X } from 'lucide-react';
import type { PendingEmployeeConfirmation } from '../model/employeeManagement';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';

interface EmployeeConfirmationDialogProps {
  confirmation: PendingEmployeeConfirmation;
  isProcessing: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function EmployeeConfirmationDialog({
  confirmation,
  isProcessing,
  onClose,
  onConfirm,
}: EmployeeConfirmationDialogProps) {
  if (!confirmation) return null;

  const { employee, type } = confirmation;
  const isDelete = type === 'delete';
  const title = isDelete ? '직원 삭제' : '수료 인증서 발급';
  const description = isDelete
    ? `${employee.name}님을 직원 목록에서 삭제하시겠습니까?`
    : `${employee.name}님에게 수료 인증서를 발급하시겠습니까?`;
  const confirmLabel = isDelete ? '삭제' : '발급';
  const confirmClassName = isDelete
    ? 'bg-red-600 hover:bg-red-700'
    : 'bg-primary hover:bg-primary/90';

  const handleClose = () => {
    if (!isProcessing) {
      onClose();
    }
  };

  return createPortal(
    <>
      <div className="fixed inset-0 z-[200] bg-black/40" onClick={handleClose} />
      <div className="fixed inset-0 z-[210] flex items-center justify-center p-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="employee-confirmation-title"
          className="w-full max-w-sm rounded-lg bg-white p-6 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-600">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h2 id="employee-confirmation-title" className="text-lg font-bold text-gray-900">
                {title}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleClose}
              disabled={isProcessing}
              className="rounded-full p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40"
              aria-label="닫기"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 text-sm leading-6 text-gray-600">{description}</p>

          <div className="mt-6 flex justify-end gap-2">
            <button
              type="button"
              onClick={handleClose}
              disabled={isProcessing}
              className="rounded px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 disabled:opacity-40"
            >
              취소
            </button>
            <button
              type="button"
              onClick={onConfirm}
              disabled={isProcessing}
              className={`min-w-16 rounded px-4 py-2 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${confirmClassName}`}
            >
              {isProcessing ? <LoadingSpinner size="xs" /> : confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}
