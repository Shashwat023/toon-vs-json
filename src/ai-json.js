import ollama from "ollama";
import users from "../data/db.json" with { type: "json" };
import { getTokenStats } from "./utils/tokenStats.js";

const ai = ollama;

async function main(query = "") {
  const systemPrompt = `You're an AI expert for chatting and resolving user queries for the given user data.
User Data:
${JSON.stringify(users)}
`;
  console.log(`systemPrompt: `, systemPrompt);
  const stats = getTokenStats(systemPrompt);

  console.log("----- JSON INPUT STATS -----");
  console.log(stats);
  console.log("----------------------------\n");

  const response = await ai.generate({
    model: "gemma3",
    prompt: `${systemPrompt}\n\nUser Question: ${query}`,
  });

  console.log("Model Response:\n", response.response);
}

main("Who is John?");
