const { OpenAI } = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateQuestions(keyMoments) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: `Genera 5 preguntas de opción múltiple basadas en los siguientes momentos clave:\n\n${keyMoments}\n\nPreguntas:` }
      ],
      max_tokens: 500,
    });
    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error al generar preguntas:', error);
    throw error;
  }
}

module.exports = { generateQuestions };