export interface RequirementsAnswer {
  answer: string;
  completed: boolean;
}


export interface CapacityAssumptions {
  dailyUsers: number;
  videosPerUser: number;
  averageVideoSize: number;
}


export interface CapacityAnswer {
  assumptions: CapacityAssumptions;
  completed: boolean;
}


export interface ApiEndpoint {
  id: string;
  method: string;
  path: string;
  description: string;
}


export interface ApiAnswer {
  endpoints: ApiEndpoint[];
  completed: boolean;
}


export interface DatabaseField {
  id: string;
  name: string;
  type: string;
}


export interface DatabaseTable {
  id: string;
  name: string;
  fields: DatabaseField[];
}


export interface DatabaseAnswer {
  tables: DatabaseTable[];
  completed: boolean;
}


export interface ArchitectureNode {
  id: string;
  type: string;
  label: string;
}


export interface ArchitectureEdge {
  id: string;
  source: string;
  target: string;
}


export interface ArchitectureAnswer {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  completed: boolean;
}


export interface BottlenecksAnswer {
  answer: string;
  completed: boolean;
}


export interface PracticeSession {

  challengeId: string;

  currentSection: number;


  requirements: RequirementsAnswer;


  capacity: CapacityAnswer;


  api: ApiAnswer;


  database: DatabaseAnswer;


  architecture: ArchitectureAnswer;


  bottlenecks: BottlenecksAnswer;

}