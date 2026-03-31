require('dotenv').config();
const { convertToAudio } = require('./convertToAudio');
const { transcribeAudio } = require('./transcribeAudio');
const { extractKeyMoments } = require('./extractKeyMoments');
const { generateQuestions } = require('./generateQuestions');
const { createExamPDF } = require('./createExamPDF');
const { downloadAndUpload } = require('./downloadAndUploadVideo');

async function main() {
  try {
    const videoUrl = 'https://www.youtube.com/watch?v=lYdYITHGOM4';
    const videoUrl2 = 'https://www.youtube.com/watch?v=G-3X7UdiNwo';
    const s3Key = await downloadAndUpload(videoUrl); // Devuelve la clave S3
    // await convertToAudio();
    // const transcript = await transcribeAudio();
    // const keyMoments = await extractKeyMoments(transcript);
    // const questions = await generateQuestions(keyMoments);
    // await createExamPDF(questions);
    // console.log('Examen generado en exam.pdf');
  } catch (error) {
    console.error('Error en el proceso:', error);
  }
}

main();
