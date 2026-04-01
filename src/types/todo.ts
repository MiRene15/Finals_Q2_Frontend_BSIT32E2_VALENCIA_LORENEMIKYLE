export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAtUtc: string;
  completedAtUtc: string | null;
  previousHash: string;
  hash: string;
};

export type TodoInput = {
  title: string;
  completed: boolean;
};

export type VerifyChainResponse = {
  isValid: boolean;
  count: number;
  message: string;
};

export type ChainStatus = {
  isValid: boolean;
  message: string;
  checkedAt: string | null;
};

export type ThemeName = "sunrise" | "ocean" | "graphite";
