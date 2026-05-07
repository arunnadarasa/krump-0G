import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { searchCorpus } from "./krump-corpus";

const inputSchema = z.object({
  message: z.string().min(1)
});

export const runElderTurn = createServerFn({ method: "POST" })
  .validator((input: unknown) => inputSchema.parse(input))
  .handler(async ({ data }) => {
    const context = searchCorpus(data.message, 3).join("\n\n");
    return {
      reply: `Stay rooted in reason and character. Context:\n\n${context}`
    };
  });
