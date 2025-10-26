
export interface Argument {
  point: string;
  evidence: string;
}

export interface Fallacy {
  name: string;
  explanation: string;
}

export interface AnalysisResult {
  summary: string;
  keyAssumptions: string[];
  argumentsFor: Argument[];
  argumentsAgainst: Argument[];
  logicalFallacies: Fallacy[];
  conclusion: string;
}
