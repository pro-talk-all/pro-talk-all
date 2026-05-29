import type { InputHTMLAttributes } from 'react';
import { AlertCircle, Building2, User, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/shared/lib/class-name';
import type { MemberType } from '../model/signup';

const inputClassName = (hasError = false, extraClassName = '') => cn(
  'w-full px-4 py-3 rounded-lg border bg-white text-gray-900 placeholder-gray-400',
  'focus:ring-2 focus:ring-primary focus:border-primary transition-shadow outline-none text-sm',
  hasError ? 'border-red-500' : 'border-gray-300',
  extraClassName
);

interface FieldLabelProps {
  htmlFor: string;
  label: string;
  error?: string;
}

export function FieldLabel({ htmlFor, label, error }: FieldLabelProps) {
  return (
    <label className="block text-sm font-medium text-gray-800 text-left" htmlFor={htmlFor}>
      {label}
      {error && <span className="text-xs text-red-600 ml-2 font-normal">{error}</span>}
    </label>
  );
}

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function TextInput({ hasError, className, ...props }: TextInputProps) {
  return <input className={inputClassName(hasError, className)} {...props} />;
}

interface MemberTypeOptionProps {
  value: MemberType;
  selectedValue: MemberType;
  label: string;
  description: string;
  Icon: LucideIcon;
  onChange: (value: MemberType) => void;
}

function MemberTypeOption({
  value,
  selectedValue,
  label,
  description,
  Icon,
  onChange,
}: MemberTypeOptionProps) {
  const inputId = value === 'individual' ? 'type_individual' : 'type_corporate';
  const isSelected = selectedValue === value;

  return (
    <div className="relative cursor-pointer">
      <input
        type="radio"
        id={inputId}
        name="member_type"
        className="peer sr-only"
        checked={isSelected}
        onChange={() => onChange(value)}
      />
      <label
        htmlFor={inputId}
        className={cn(
          'flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all',
          isSelected ? 'border-primary bg-primary shadow-md' : 'border-gray-300 bg-white hover:bg-gray-50'
        )}
      >
        <div className={cn('p-2 rounded-lg', isSelected ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-500')}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex flex-col">
          <span className={cn('text-base font-bold', isSelected ? 'text-white' : 'text-gray-900')}>
            {label}
          </span>
          <span className={cn('text-sm', isSelected ? 'text-blue-100' : 'text-gray-500')}>
            {description}
          </span>
        </div>
      </label>
    </div>
  );
}

export function MemberTypeSelector({
  memberType,
  onChange,
}: {
  memberType: MemberType;
  onChange: (value: MemberType) => void;
}) {
  return (
    <div className="lg:col-span-1 space-y-2">
      <div className="space-y-4">
        <MemberTypeOption
          value="individual"
          selectedValue={memberType}
          label="일반회원"
          description="개인 사용자"
          Icon={User}
          onChange={onChange}
        />
        <MemberTypeOption
          value="corporate"
          selectedValue={memberType}
          label="기업회원"
          description="단체 교육 사용자"
          Icon={Building2}
          onChange={onChange}
        />
      </div>
    </div>
  );
}

export function ApiErrorAlert({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
      <AlertCircle className="h-5 w-5 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export function SubmitSection({ isLoading }: { isLoading: boolean }) {
  return (
    <>
      <div className="pt-4">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-blue-600 text-white font-bold text-lg py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? '가입 처리 중...' : '회원가입'}
        </button>
      </div>

      <div className="text-center pt-2">
        <span className="text-sm text-gray-500">이미 계정이 있으신가요? </span>
        <Link to="/login" className="text-sm text-primary hover:underline font-medium">
          로그인
        </Link>
      </div>
    </>
  );
}
