import { X } from 'lucide-react';
import type { CompanyPolicyInput } from '../model/policy';
import { PolicyRegisterForm } from './PolicyRegisterForm';

interface PolicyRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (policy: CompanyPolicyInput) => void;
}

export function PolicyRegisterModal({ isOpen, onClose, onSubmit }: PolicyRegisterModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-gray-900/50 flex items-center justify-center z-50 transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 id="modal-title" className="text-xl font-bold text-gray-900">
            새로운 정책 등록
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary rounded-full p-1"
            aria-label="닫기"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <PolicyRegisterForm onSubmit={onSubmit} onSubmitted={onClose} />
      </div>
    </div>
  );
}
