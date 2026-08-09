export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Challenge {
  id: string;

  title: string;

  company: string;

  difficulty: Difficulty;

  duration: string;

  description: string;

  sections: string[];
}