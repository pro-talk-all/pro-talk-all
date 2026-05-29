export const getSimulationScoreFeedback = (score: number) => {
    if (score >= 80) return '훌륭합니다! 매우 잘 작성하셨어요.';
    if (score >= 60) return '잘하고 있어요! 조금만 더 다듬으면 완벽해요.';
    return '아직 개선할 부분이 있어요. 피드백을 참고해 보세요.';
};
