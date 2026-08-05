const nodemailer = require('nodemailer');
const config = require('../config/env');

let transporter = null;

function getTransporter() {
  if (!config.isEmailConfigured) {
    return null;
  }
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: config.email.service,
      auth: {
        user: config.email.user,
        pass: config.email.pass
      }
    });
  }
  return transporter;
}

async function sendContactEmail({ name, email, message }) {
  const activeTransporter = getTransporter();

  if (!activeTransporter) {
    return { sent: false, reason: 'EMAIL_NOT_CONFIGURED' };
  }

  const mailOptions = {
    from: `"JacobDev Portfolio" <${config.email.user}>`,
    to: config.email.to,
    replyTo: email,
    subject: `New portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: sans-serif; line-height: 1.6;">
        <h2>New message from your portfolio</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      </div>
    `
  };

  await activeTransporter.sendMail(mailOptions);
  return { sent: true };
}

module.exports = { sendContactEmail };
