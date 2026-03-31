const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function analyzeTask(text) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `
You are an AI that extracts structured task data.
Return JSON with:
type (reminder, summary, general),
task (short description),
time (ISO format or null)
        `,
      },
      {
        role: "user",
        content: text,
      },
    ],
  });

  const output = response.choices[0].message.content;

  return JSON.parse(output);
}

module.exports = analyzeTask;