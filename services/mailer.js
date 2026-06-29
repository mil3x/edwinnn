const nodemailer = require('nodemailer');

async function enviarCorreoCorte({ desde, password, hasta, asunto, cuerpo, csvContent, csvFilename }) {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: { user: desde, pass: password }
  });

  await transporter.sendMail({
    from: '"Kaan Luum POS" <' + desde + '>',
    to: hasta,
    subject: asunto,
    text: cuerpo,
    attachments: [
      {
        filename: csvFilename,
        content: Buffer.from('﻿' + csvContent, 'utf8'),
        contentType: 'text/csv; charset=utf-8'
      }
    ]
  });
}

module.exports = { enviarCorreoCorte };
