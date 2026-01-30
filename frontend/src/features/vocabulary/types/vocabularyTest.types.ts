

export interface TestQuestion {
  id: number;
  questionTitle: string;
  content: string;
  options: {
    id: number;
    text: string;
  }[];
  correctOptionId: number; //정답 ID
}
