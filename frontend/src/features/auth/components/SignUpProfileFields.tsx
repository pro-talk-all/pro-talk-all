import { FieldLabel, TextInput } from './SignUpFormControls';
import type { SignUpFormState } from './SignUpFormTypes';

export function ProfileFields({ form }: { form: SignUpFormState }) {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <FieldLabel htmlFor="name" label="이름" error={form.errors.name} />
          <TextInput
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={(event) => form.updateName(event.target.value)}
            placeholder="홍길동"
            hasError={Boolean(form.errors.name)}
          />
        </div>
        <div className="space-y-2">
          <FieldLabel htmlFor="birth" label="생년월일" error={form.errors.birth} />
          <TextInput
            id="birth"
            name="birth"
            type="date"
            value={form.birth}
            onChange={(event) => form.updateBirth(event.target.value)}
            hasError={Boolean(form.errors.birth)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <FieldLabel htmlFor="phone" label="전화번호" error={form.errors.phoneNumber} />
        <TextInput
          id="phone"
          name="phone"
          type="tel"
          value={form.phoneNumber}
          onChange={(event) => form.updatePhoneNumber(event.target.value)}
          placeholder="010-0000-0000"
          hasError={Boolean(form.errors.phoneNumber)}
        />
      </div>
    </>
  );
}
