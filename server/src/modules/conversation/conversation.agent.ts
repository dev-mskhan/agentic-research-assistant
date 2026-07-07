import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import {
  HumanMessage,
  AIMessage,
  BaseMessage,
  ToolMessage,
} from "@langchain/core/messages";
import { tools } from "./conversation.tools.js";
import { Conversation } from "./conversation.model.js";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  apiKey: process.env.GOOGLE_API_KEY as string,
  temperature: 0.1,
});

const agent = createReactAgent({
  llm: model,
  tools,
});

function tracesToMessages(
  traces: { input: string; output: string }[],
): BaseMessage[] {
  const messages: BaseMessage[] = [];
  for (const t of traces) {
    messages.push(new HumanMessage(t.input));
    messages.push(new AIMessage(t.output));
  }
  return messages;
}

export async function runAgent(sessionId: string, input: string) {
  const convo = await Conversation.findOne({ sessionId });
  const chatHistory = tracesToMessages(convo?.traces ?? []);

  const result = await agent.invoke({
    messages: [...chatHistory, new HumanMessage(input)],
  });

  const messages = result.messages;
  const finalMessage = messages[messages.length - 1];
  const output = finalMessage!.content as string;

  const trace: { tool: string; toolInput: unknown; observation: string }[] = [];
  for (const msg of messages) {
    if (msg instanceof AIMessage && msg.tool_calls?.length) {
      for (const call of msg.tool_calls) {
        const toolResult = messages.find(
          (m): m is ToolMessage =>
            m instanceof ToolMessage && m.tool_call_id === call.id,
        );
        trace.push({
          tool: call.name,
          toolInput: call.args,
          observation: (toolResult?.content as string) ?? "",
        });
      }
    }
  }

  await Conversation.updateOne(
    { sessionId },
    {
      $push: {
        traces: { input, steps: trace, output },
      },
    },
    { upsert: true },
  );

  return output;
}
