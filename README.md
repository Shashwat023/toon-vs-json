# TOON vs JSON for LLM Context  
### Token Efficiency & Response Quality Benchmark

This project is an experimental comparison of **JSON vs TOON (Token-Oriented Object Notation)** for passing structured data into Large Language Models (LLMs).

The goal was to answer four core questions:

1. Does TOON actually reduce token usage compared to JSON?
2. Does TOON affect output quality?
3. What happens when the data is deeply **nested**?
4. Can we **optimize nested data** to regain TOON’s benefits?

All experiments were executed **locally** using:
- **Ollama** runtime  
- **Gemma 3** model  
- **gpt-tokenizer** for approximate token counting  
- **@toon-format/toon** for TOON encoding

No cloud APIs were used.

---

## Key Findings (TL;DR)

- On **flat structured data**, TOON reduced prompt tokens by **≈40%** compared to JSON and produced **more detailed answers**.
- On **raw nested JSON**, TOON sometimes consumed **more tokens than JSON** and response quality did **not improve**.
- After **flattening the nested structure**, TOON again achieved **≈39–40% token reduction** with **no loss in answer quality**.
- **Conclusion:**  
  TOON is most effective when the data is **flat or pre-flattened**.  
  Raw deeply nested JSON should be flattened before converting to TOON.

---

## Repository Structure

```text
.
├─ package.json
├─ package-lock.json
├─ README.md
├─ data/
│  ├─ db.json               # Simple flat user dataset
│  ├─ db_nested.json        # Deeply nested dataset
│  └─ db_nested_flat.json   # Flattened version of nested dataset
├─ src/
│  ├─ ai-json.js            # JSON experiment runner
│  ├─ ai-toon.js            # TOON experiment runner
│  ├─ nested_to_flat.js    # Nested → flattened converter
│  └─ utils/
│     └─ tokenStats.js     # Token / size measurement utility
└─ results/
   └─ results.txt
```

## Installation & Setup

1. Install Node dependencies
npm install

This project depends on:

ollama

gpt-tokenizer

@toon-format/toon

All are listed in package.json.

2. Install and run Ollama

Download Ollama from the official site, then run:
ollama pull gemma3
ollama run gemma3

This starts the local model server on:
http://localhost:11434

## Datasets
1. Flat Dataset

data/db.json
A simple flat user dataset with key–value pairs.

2. Nested Dataset

data/db_nested.json
A highly structured dataset with:

nested name objects

profile objects

nested addresses

social contacts

activity logs

3. Flattened Dataset

data/db_nested_flat.json
Generated from db_nested.json using:

node src/nested_to_flat.js


This converts complex nested objects into a tabular flat structure suitable for TOON.

Token Measurement Method

Since local models do not expose real token usage, an approximate but consistent method is used.

// src/utils/tokenStats.js
import { encode as encodeTokens } from "gpt-tokenizer";

export function getTokenStats(text) {
  return {
    characters: text.length,
    bytes: Buffer.byteLength(text, "utf-8"),
    approxTokens: encodeTokens(text).length
  };
}


## Important Notes:

These are approximate GPT-style tokens, not Gemma’s internal tokens.

However, since the same tokenizer is used for both JSON and TOON, the relative reduction remains valid.

Experiments
1. Flat Data: JSON vs TOON

Scripts:

src/ai-json.js

src/ai-toon.js

Measured using db.json.

Observed behavior:

TOON reduced tokens by ~40%

TOON responses contained richer contextual details than JSON

Example:

JSON output: short summary

TOON output: included role, interests, and full address

2. Raw Nested Data: JSON vs TOON

Using:

db_nested.json

Direct JSON vs direct TOON encoding

Observed stats:

Nested JSON:
  approxTokens ≈ 4362

Nested TOON:
  approxTokens ≈ 5121


## Observations:

Token size increased for both formats.

TOON used more tokens than JSON.

Model responses showed no quality improvement.

In some cases, entity matching failed entirely.

## Conclusion:

Raw nested data is a bad input form for TOON.

3. Flattened Nested Data: JSON vs TOON

Using:

db_nested_flat.json

Results:

Flattened JSON:
  approxTokens = 2813

Flattened TOON:
  approxTokens = 1715


Reduction:

≈ 39% token decrease using TOON


Response Quality:

JSON and TOON produced nearly identical semantic answers.

No degradation in accuracy after flattening.

Comparison Table
| Scenario                 | Format | Tokens | Observation                             |
| ------------------------ | ------ | ------ | --------------------------------------- |
| Flat Dataset             | JSON   | N      | Baseline                                |
| Flat Dataset             | TOON   | ~0.6N  | ≈40% reduction, richer output           |
| Raw Nested Dataset       | JSON   | ~4362  | High tokens, acceptable responses       |
| Raw Nested Dataset       | TOON   | ~5121  | More tokens than JSON, no clear benefit |
| Flattened Nested Dataset | JSON   | 2813   | Clean, consistent output                |
| Flattened Nested Dataset | TOON   | 1715   | ≈39% reduction, same output quality     |

How to Run the Code
Run JSON Experiment
node src/ai-json.js

This will:

Inject JSON into the system prompt

Print token statistics

Query Gemma

Print the model response

Run TOON Experiment
node src/ai-toon.js


This will:

Convert JSON to TOON format

Print TOON token statistics

Query Gemma

Print the model response

Generate Flattened Dataset
node src/nested_to_flat.js

Final Conclusions

TOON provides significant token compression (~40%) when used on flat structured data.

TOON is not optimal for deeply nested raw JSON.

A simple data flattening step restores TOON’s compression advantage without hurting model understanding.

For real-world LLM systems, a recommended pipeline is:

Nested JSON → Flatten → TOON → LLM


This yields both:

Lower token costs

Stable response quality

Limitations

Token counts are approximate (GPT tokenizer proxy).

Only one local model (Gemma 3) was tested.

Synthetic datasets were used.

Future Work

Compare across GPT-4o, LLaMA, Mistral.

Measure latency and throughput.

Add a web UI for live JSON → TOON conversion.

Benchmark on log/event-stream data.

License

Open for academic and experimental use.
You may add MIT / Apache-2.0 as needed.

Author

If you find this work useful or want to extend it, feel free to fork the repository or open an issue.
