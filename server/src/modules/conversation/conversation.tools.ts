import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";
import { evaluate } from "mathjs";

export const searchTool = new DynamicStructuredTool({
  name: "web_search",
  description:
    "Search the web for current information, news, or facts you don't already know. Input is a search query string.",
  schema: z.object({
    query: z.string().describe("The search query"),
  }),
  func: async ({ query }) => {
    const res = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: process.env.TAVILY_API_KEY,
        query,
        max_results: 3,
      }),
    });

    if (!res.ok) {
      return `Search failed: ${res.status} ${res.statusText}`;
    }

    const data = await res.json();
    const results = (data.results ?? [])
      .map((r: any) => `${r.title}: ${r.content}`)
      .join("\n\n");

    return results || "No results found.";
  },
});

export const calculatorTool = new DynamicStructuredTool({
  name: "calculator",
  description:
    "Evaluate a math expression. Use this for any arithmetic, percentages, or numeric calculations. Input must be a valid math expression string, e.g. '12 * (5 + 3)'.",
  schema: z.object({
    expression: z.string().describe("A math expression, e.g. '2 + 2 * 10'"),
  }),
  func: async ({ expression }) => {
    try {
      const result = evaluate(expression);
      return String(result);
    } catch {
      return "Error: invalid math expression";
    }
  },
});

export const tools = [searchTool, calculatorTool];
