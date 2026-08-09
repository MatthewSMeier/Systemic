export interface PracticeAnswer {
  section: string;
  answer: string;
  completed: boolean;
}


export interface PracticeSession {

  challengeId: string;

  currentSection: number;

  answers: PracticeAnswer[];

}