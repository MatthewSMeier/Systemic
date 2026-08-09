export type Difficulty = "Easy" | "Medium" | "Hard";

export interface ChallengeTheme {
  primary: string;
  primaryHover: string;
  primaryLight: string;
  border: string;
  text: string;
  gradient: string;
}


export interface Challenge {
  id: string;
  title: string;
  company: string;
  difficulty: string;
  duration: string;
  sections: string[];

  theme: ChallengeTheme;
}