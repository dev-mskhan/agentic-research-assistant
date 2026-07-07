// models/conversation.model.ts
import { Schema, model, Document } from "mongoose";

interface Step {
  tool: string;
  toolInput: unknown;
  observation: string;
}

interface Trace {
  input: string;
  steps: Step[];
  output: string;
  createdAt?: Date;
}

export interface ConversationDoc extends Document {
  sessionId: string;
  traces: Trace[];
}

const stepSchema = new Schema<Step>(
  {
    tool: { type: String, required: true },
    toolInput: { type: Schema.Types.Mixed },
    observation: { type: String },
  },
  { _id: false },
);

const traceSchema = new Schema<Trace>(
  {
    input: { type: String, required: true },
    steps: { type: [stepSchema], default: [] },
    output: { type: String, required: true },
  },
  { timestamps: true },
);

const conversationSchema = new Schema<ConversationDoc>({
  sessionId: {
    type: String,
    required: true,
    unique: true,
    index: true,
    ref: "User",
  },
  traces: { type: [traceSchema], default: [] },
});

export const Conversation = model<ConversationDoc>(
  "Conversation",
  conversationSchema,
);
