import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignUpFormContent, useSignUpForm } from '@/features/auth';
import { Header } from '@/shared/ui/layout';
import './SignUp.css';

export function SignUp() {
  const navigate = useNavigate();
  const handleSignUpSuccess = useCallback(() => {
    navigate('/login');
  }, [navigate]);

  const signUpForm = useSignUpForm({ onSuccess: handleSignUpSuccess });

  return (
    <div className="signup-page-wrapper bg-[#EFEFEF] font-sans">
      <Header />
      <main className="signup-card bg-p-white w-full max-w-4xl rounded-xl shadow-custom border border-gray-100">
        <h1 className="signup-title text-3xl font-bold text-text-light tracking-tight text-left font-nexon">
          회원가입
        </h1>
        <SignUpFormContent form={signUpForm} />
      </main>
    </div>
  );
}
