const { exec } = require('child_process');
const fs = require('fs');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
});

async function downloadAndUpload(videoUrl) {
  try {
    // Descargar video
    await new Promise((resolve, reject) => {
      exec(`yt-dlp '${videoUrl}' -o video.mp4 --merge-output-format mp4`, (error) => {
        error ? reject(error) : resolve();
      });
    });

    // Subir a S3
    const fileContent = fs.readFileSync('video.mp4');
    const uploadParams = {
      Bucket: process.env.S3_BUCKET,
      Key: `videos/${Date.now()}.mp4`,
      Body: fileContent,
      ContentType: 'video/mp4'
    };
    
    await s3.send(new PutObjectCommand(uploadParams));
    console.log('Video subido a S3:', uploadParams.Key);
    return uploadParams.Key;

  } catch (error) {
    console.error('Error en proceso:', error);
    throw error;
  }
}

module.exports = { downloadAndUpload };
