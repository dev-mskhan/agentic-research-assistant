export interface User {
  _id: string;
  name: string;
  email: string;
}

export interface Step {
  tool: string;
  toolInput: unknown;
  observation: string;
}

export interface Trace {
  input: string;
  output: string;
  steps: Step[];
  createdAt: string;
}

export interface Conversation {
  _id: string;
  sessionId: string;
  traces: Trace[];
}

export interface ChatResponse {
  output: string;
}

export interface AuthResponse {
  user: User;
}
