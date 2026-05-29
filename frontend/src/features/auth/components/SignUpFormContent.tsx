import {
  ApiErrorAlert,
  MemberTypeSelector,
  SubmitSection,
} from './SignUpFormControls';
import { CorporateFields } from './SignUpCorporateFields';
import { EmailVerificationFields } from './SignUpEmailVerificationFields';
import type { SignUpFormState } from './SignUpFormTypes';
import { PasswordFields } from './SignUpPasswordFields';
import { ProfileFields } from './SignUpProfileFields';

export function SignUpFormContent({ form }: { form: SignUpFormState }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-12 gap-y-6 mt-8">
      <MemberTypeSelector memberType={form.memberType} onChange={form.setMemberType} />

      <div className="lg:col-span-2">
        <form className="flex flex-col gap-4" onSubmit={form.handleSubmit}>
          {form.apiError && <ApiErrorAlert message={form.apiError} />}
          <ProfileFields form={form} />
          <EmailVerificationFields form={form} />
          {form.success && <div className="text-green-600 text-sm">{form.success}</div>}
          <PasswordFields form={form} />
          <CorporateFields form={form} />
          <SubmitSection isLoading={form.isLoading} />
        </form>
      </div>
    </div>
  );
}
