export type AppView = "UPLOAD" | "PREVIEW" | "QUIZ" | "RESULT";
export type GameMode = "CLASSIC" | "SURVIVAL" | "TIME_ATTACK" | "HIDDEN_BOMB";

export interface Question {
  id: string;
  kategori: string;
  pertanyaan: string;
  A: string;
  B: string;
  C: string;
  kunci?: string;
}

export interface Results {
  score: number;
  correct: number;
  total: number;
  isPractice: boolean;
  gameMode: GameMode;
  livesRemaining?: number;
}
