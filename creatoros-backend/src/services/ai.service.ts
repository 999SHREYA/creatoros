import { Configuration, OpenAIApi } from "openai";

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});

const openai = new OpenAIApi(configuration);

export const summarizeTask = async (taskText: string) => {
  const response = await openai.createChatCompletion({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "You are a productivity assistant." },
      { role: "user", content: `Summarize this task briefly: ${taskText}` }
    ],
    max_tokens: 50,
  });

  return response.data.choices[0].message?.content?.trim();
};

export const suggestNextSteps = async (taskText: string) => {
  const response = await openai.createChatCompletion({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "You are a productivity assistant." },
      { role: "user", content: `Give 3 actionable next steps for this task: ${taskText}` }
    ],
    max_tokens: 100,
  });

  return response.data.choices[0].message?.content?.trim();
};