// 시뮬레이션 페이지
import { SimulationList } from '@features/simulation';
import type { Simulation } from '@features/simulation';

// 목업 데이터
const mockSimulations: Simulation[] = [
    {
        id: '1',
        category: 'boss',
        title: '업무 보고 이메일 보내기',
        description: '프로젝트 마감 기한 연장을 요청하는 정중한 메일을 작성해 보세요. 사유와 구체적인 새로운 기한이 포함되어야 합니다.',
        score: 92,
        isCompleted: true,
        isInProgress: false,
    },
    {
        id: '2',
        category: 'boss',
        title: '업무 보고 이메일 보내기',
        description: '프로젝트 마감 기한 연장을 요청하는 정중한 메일을 작성해 보세요. 사유와 구체적인 새로운 기한이 포함되어야 합니다.',
        score: 92,
        isCompleted: true,
        isInProgress: false,
    },
    {
        id: '3',
        category: 'boss',
        title: '업무 보고 이메일 보내기',
        description: '프로젝트 마감 기한 연장을 요청하는 정중한 메일을 작성해 보세요. 사유와 구체적인 새로운 기한이 포함되어야 합니다.',
        isCompleted: false,
        isInProgress: true,
    },
    {
        id: '4',
        category: 'professor',
        title: '성적 정정 이메일 보내기',
        description: '성적 정정을 요청하는 정중한 메일을 작성해 보세요. 사유와 구체적인 새로운 기한이 포함되어야 합니다.',
        score: 65,
        isCompleted: true,
        isInProgress: false,
    },
    {
        id: '5',
        category: 'professor',
        title: '성적 정정 이메일 보내기',
        description: '성적 정정을 요청하는 정중한 메일을 작성해 보세요. 사유와 구체적인 새로운 기한이 포함되어야 합니다.',
        score: 65,
        isCompleted: true,
        isInProgress: false,
    },
];

export const SimulationPage = () => {
    const handleSelect = (id: string) => {
        console.log('Selected simulation:', id);
        // TODO: 시뮬레이션 상세 페이지로 이동
    };

    return (
        <div className="bg-[#EFEFEF] p-5 rounded-2xl w-full border border-1 border-[#D9D9D9]">
            <SimulationList
                simulations={mockSimulations}
                onSelect={handleSelect}
            />
        </div>
    );
};
