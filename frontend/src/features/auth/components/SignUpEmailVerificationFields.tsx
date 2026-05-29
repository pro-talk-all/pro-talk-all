import type { ChangeEvent } from 'react';
import { FieldLabel, TextInput } from './SignUpFormControls';
import type { SignUpFormState } from './SignUpFormTypes';

export function EmailVerificationFields({ form }: { form: SignUpFormState }) {
  const handleVerificationCodeChange = (event: ChangeEvent<HTMLInputElement>) => {
    form.setVerificationCode(event.target.value);
  };

  return (
    <>
      <div className="space-y-2">
        <FieldLabel htmlFor="email" label="이메일" error={form.errors.email} />
        <div className="flex gap-2">
          <TextInput
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={(event) => form.updateEmail(event.target.value)}
            placeholder="example@email.com"
            disabled={form.isEmailVerified}
            hasError={Boolean(form.errors.email)}
            className="flex-1 disabled:bg-gray-100"
          />
          <button
            type="button"
            onClick={form.handleSendVerificationCode}
            disabled={form.isSendingCode || form.isEmailVerified}
            className="px-4 py-3 bg-primary text-white font-medium rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-sm"
          >
            {form.isSendingCode
              ? '발송 중...'
              : form.isEmailVerified
                ? '인증완료'
                : form.isEmailSent
                  ? '재인증'
                  : '인증요청'}
          </button>
        </div>
      </div>

      {form.isEmailSent && !form.isEmailVerified && (
        <div className="space-y-2">
          <FieldLabel htmlFor="verification_code" label="인증번호" />
          <div className="flex gap-2">
            <TextInput
              id="verification_code"
              name="verification_code"
              type="text"
              value={form.verificationCode}
              onChange={handleVerificationCodeChange}
              placeholder="인증번호 6자리"
              className="flex-1"
            />
            <button
              type="button"
              onClick={form.handleVerifyCode}
              disabled={form.isVerifyingCode}
              className="px-4 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap text-sm"
            >
              {form.isVerifyingCode ? '확인 중...' : '확인'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
