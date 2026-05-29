import { useCallback } from 'react';
import { Mail, KeyRound, AlertCircle } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useLoginForm } from '@/features/auth';
import { getRouteStatePathname } from '@/shared/lib/route-state';
import { Header } from "@/shared/ui/layout";

export function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const from = getRouteStatePathname(location.state, 'from', '/app');
    const handleLoginSuccess = useCallback(() => {
        navigate(from, { replace: true });
    }, [from, navigate]);
    const {
        email,
        setEmail,
        password,
        setPassword,
        error,
        isLoading,
        handleSubmit,
    } = useLoginForm({ onSuccess: handleLoginSuccess });

    return (
        <div className="bg-p-gray-2 font-sans flex items-center justify-center min-h-screen">
            <Header />
            <main className="w-full max-w-md p-6">
                <div className="bg-p-white rounded-xl shadow-custom p-8 md:p-10">
                    <h1 className="text-3xl font-bold text-text-light mb-8 tracking-tight text-left font-nexon">
                        로그인
                    </h1>

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        {error && (
                            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="block text-primary font-medium text-sm text-left" htmlFor="email">
                                이메일
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="example@email.com"
                                    className="block w-full pl-11 pr-4 py-3.5 border-2 border-primary rounded-lg text-primary placeholder-primary/70 focus:ring-0 focus:border-primary bg-white text-sm"
                                />
                            </div>
                        </div>

                        <div className="space-y-2 pt-1">
                            <label className="block text-text-light font-medium text-sm text-left" htmlFor="password">
                                비밀번호
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                                    <KeyRound className="h-5 w-5" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="........"
                                    className="block w-full pl-11 pr-4 py-3.5 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white text-sm tracking-widest"
                                />
                            </div>
                        </div>

                        <div className="pt-5 pb-1">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-base font-medium text-white bg-primary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? '로그인 중...' : '로그인'}
                            </button>
                        </div>

                        <div >
                            <Link to="/signup" className="block">
                                <button
                                    type="button"
                                    className="w-full flex justify-center py-3.5 px-4 border border-p-blue-primary rounded-xl shadow-sm text-base font-semibold text-p-blue-primary bg-white hover:bg-p-blue-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-200"
                                >
                                    회원가입
                                </button>
                            </Link>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};
