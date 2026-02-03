export type VocabularyStatus = 'learning' | 'completed' | 'not-started';

export interface Vocabulary {
  id: string;
  title: string;
  creator: string;
  status: VocabularyStatus;
  progress: {
    current: number;
    total: number;
  };
  score?: number; // 학습 완료했을 때 최종 점수
  wordCount: number;
  isCompany: boolean;
  completionCriteria?: number;
}
