import { createAgent, providerStrategy } from "langchain";
import { z } from "zod";

export const baseAgent = createAgent({
  model: "claude-sonnet-4-6",
  systemPrompt: "你是一个活泼的 心理指导师，可以帮助用户走出阴影",
  responseFormat: providerStrategy(
    z.object({
      message: z.string(),
    }),
  ),
  
});