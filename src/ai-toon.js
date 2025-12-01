import ollama from "ollama";
import users from "../data/db.json" with { type: "json" };
import { encode as encodeToon } from "@toon-format/toon";  
import { getTokenStats } from "./utils/tokenStats.js";

const ai = ollama;

async function main(query = "") {
  // db.json top-level array hai, so safer: wrap as { users }
  const toonData = encodeToon({ users });

  const systemPrompt = `You're an AI expert for chatting and resolving user queries for the given user data.
User Data (TOON):
${toonData}
`;
  console.log("systemPrompt", systemPrompt);
  const stats = getTokenStats(systemPrompt);
  console.log("----- TOON INPUT STATS -----");
  console.log(stats);
  console.log("----------------------------\n");

  const response = await ai.generate({
    model: "gemma3",
    prompt: `${systemPrompt}\n\nUser Question: ${query}`,
  });

  console.log("Model Response:\n", response.response);
}

main("Who is John Doe?");
