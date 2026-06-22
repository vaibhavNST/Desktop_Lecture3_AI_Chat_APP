import Groq from "groq-sdk";

const groqClient = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API,
  dangerouslyAllowBrowser: true,
});

/**
 * Takes the full messages array and sends it to Groq.
 * Returning the full history each call is what gives the AI its "memory".
 *
 */

export async function main(message) {
  try {
    const chatCompletion = await getGroqChatCompletion(message);
    // Print the completion returned by the LLM.
    console.log(chatCompletion.choices[0]?.message?.content || null);
    return chatCompletion.choices[0]?.message?.content || null
  } catch (error) {
    console.log(error);
  }
}

/**
 * Currently the API of GROQ is stateless, therefore providing context of previous message
 */
export async function getGroqChatCompletion(message) {
  return groqClient.chat.completions.create({
    messages: [
     ...message
    ],
    model: "openai/gpt-oss-20b",
  });
}
