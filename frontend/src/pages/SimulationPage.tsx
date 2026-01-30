// 시뮬레이션 페이지
import { useNavigate } from 'react-router-dom';
import { SimulationList } from '@features/simulation';
import type { Simulation } from '@features/simulation';

// 목업 데이터
const mockSimulations: Simulation[] = [
    {
        id: '1',
        type: 'mail',
        category: 'boss',
        title: '업무 보고 이메일 보내기',
        description: '프로젝트 마감 기한 연장을 요청하는 정중한 메일을 작성해 보세요. 사유와 구체적인 새로운 기한이 포함되어야 합니다.',
        score: 92,
        isCompleted: true,
        isInProgress: false,
    },
    {
        id: '2',
        type: 'chat',
        category: 'professor',
        title: '면담 일정 조율하기',
        description: '교수님께 면담 일정을 잡기 위한 채팅을 보내보세요. 정중한 인사와 함께 가능한 시간을 제시해야 합니다.',
        score: 88,
        isCompleted: true,
        isInProgress: false,
    },
    {
        id: '3',
        type: 'call',
        category: 'boss',
        title: '긴급 상황 보고하기',
        description: '서버 에러가 발생한 긴급 상황을 상사에게 전화로 보고하세요. 핵심 내용을 명확하고 신속하게 전달해야 합니다.',
        isCompleted: false,
        isInProgress: true,
    },
    {
        id: '4',
        type: 'mail',
        category: 'professor',
        title: '성적 정정 이메일 보내기',
        description: '성적 정정을 요청하는 정중한 메일을 작성해 보세요. 사유와 구체적인 새로운 기한이 포함되어야 합니다.',
        score: 65,
        isCompleted: true,
        isInProgress: false,
    },
];

export const SimulationPage = () => {
    const navigate = useNavigate();

    const handleSelect = (id: string) => {
        const simulation = mockSimulations.find(sim => sim.id === id);
        if (!simulation) return;

        console.log('Selected simulation:', simulation);

        if (simulation.type === 'mail') {
            navigate('/app/simulation/mail');
        } else {
            console.log(`Navigate to ${simulation.type} simulation (Not implemented yet)`);
            // 추후 구현: navigate(\`/app/simulation/${simulation.type}\`);
        }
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
