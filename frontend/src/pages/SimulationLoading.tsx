import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const SimulationLoading = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/app/simulation/result');
        }, 3000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="flex-1 h-full bg-white dark:bg-gray-900 rounded-2xl flex flex-col items-center justify-center relative shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex flex-col items-center justify-center animate-fade-in-up">
                <div className="relative w-24 h-24 mb-10">
                    <div className="absolute inset-0 border-[6px] border-blue-100 dark:border-blue-900/30 rounded-full"></div>
                    <div className="absolute inset-0 border-[6px] border-[#546EF6] border-t-transparent rounded-full animate-spin"></div>
                </div>
                <div className="text-center space-y-2">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white relative inline-block">
                        <span className="relative z-10">보내주신 메일을 분석하고 있어요</span>
                        <span className="absolute bottom-1 left-0 w-full h-3 bg-blue-100/60 dark:bg-blue-900/40 -z-0"></span>
                    </h3>
                    <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white relative inline-block block mt-2">
                        <span className="relative z-10">잠시만 기다려 주세요</span>
                        <span className="absolute bottom-1 left-0 w-full h-3 bg-blue-100/60 dark:bg-blue-900/40 -z-0"></span>
                    </p>
                </div>
            </div>
        </div>
    );
};