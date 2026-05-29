import { FieldLabel, TextInput } from './SignUpFormControls';
import type { SignUpFormState } from './SignUpFormTypes';

export function PasswordFields({ form }: { form: SignUpFormState }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="space-y-2">
        <FieldLabel htmlFor="password" label="비밀번호" error={form.errors.password} />
        <TextInput
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={(event) => form.updatePassword(event.target.value)}
          placeholder="········"
          hasError={Boolean(form.errors.password)}
          className="tracking-widest"
        />
        <p className="text-xs text-gray-500">8자 이상, 영문 대/소문자, 숫자, 특수문자 포함</p>
      </div>

      <div className="space-y-2">
        <FieldLabel
          htmlFor="password_confirm"
          label="비밀번호 확인"
          error={form.errors.passwordConfirm}
        />
        <TextInput
          id="password_confirm"
          name="password_confirm"
          type="password"
          value={form.passwordConfirm}
          onChange={(event) => form.updatePasswordConfirm(event.target.value)}
          placeholder="········"
          hasError={Boolean(form.errors.passwordConfirm)}
          className="tracking-widest"
        />
      </div>
    </div>
  );
}
