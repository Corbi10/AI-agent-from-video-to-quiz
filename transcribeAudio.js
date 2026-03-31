const { exec } = require('child_process');
const fs = require('fs');

async function transcribeAudio() {
  try {
    await new Promise((resolve, reject) => {
      const command = `/usr/local/Cellar/python@3.10/3.10.16/bin/python3.10 -m whisper audio.mp3 --model small --output_dir . --output_format txt`;
      exec(command, (error) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });
    console.log('Audio transcrito');
    // Lee el archivo de transcripción generado
    const transcript = fs.readFileSync('audio.txt', 'utf8');
    return transcript;
  } catch (error) {
    console.error('Error al transcribir el audio:', error);
    throw error;
  }
}

module.exports = { transcribeAudio };
