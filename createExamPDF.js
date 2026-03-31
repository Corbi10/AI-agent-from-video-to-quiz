const PDFDocument = require('pdfkit');
const fs = require('fs');

async function createExamPDF(questions) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    const stream = fs.createWriteStream('exam.pdf');

    doc.pipe(stream);
    doc.fontSize(16).text('Examen', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(questions);
    doc.end();

    stream.on('finish', resolve);
    stream.on('error', reject);
  });
}

module.exports = { createExamPDF };
