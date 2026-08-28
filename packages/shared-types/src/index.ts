export type AIResult = {
  type: string;
  summary: string;
  confidence: number;
  evidence: string[];
  recommendedActions: string[];
};
