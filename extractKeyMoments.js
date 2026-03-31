const { OpenAI } = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function extractKeyMoments(transcript) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: `Extrae los momentos clave del siguiente texto:\n\n${transcript}\n\nMomentos clave:` }
      ],
      max_tokens: 500,
    });
    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error al extraer momentos clave:', error);
    throw error;
  }
}

module.exports = { extractKeyMoments };