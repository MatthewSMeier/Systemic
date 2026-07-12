export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Problem {
  id: number;
  title: string;
  difficulty: Difficulty;
  duration: string;
  description: string;
}