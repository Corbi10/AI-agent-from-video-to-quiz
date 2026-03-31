const ffmpeg = require('fluent-ffmpeg');

async function convertToAudio() {
  try {
    ffmpeg('video.mp4')
      .format('mp3')
      .save('audio.mp3')
      .on('end', () => console.log('Audio generado'))
      .on('error', (err) => console.error('Error al convertir a audio:', err));
  } catch (error) {
    console.error('Error al convertir a audio:', error);
  }
}

module.exports = { convertToAudio };
