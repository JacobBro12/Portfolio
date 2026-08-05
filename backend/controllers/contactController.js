const fs = require('fs');
const path = require('path');
const { sendContactEmail } = require('../utils/mailer');

const messagesFilePath = path.join(__dirname, '..', 'data', 'messages.json');

function readMessages() {
  try {
    const raw = fs.readFileSync(messagesFilePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
}

function saveMessage(entry) {
  const messages = readMessages();
  messages.push(entry);
  fs.writeFileSync(messagesFilePath, JSON.stringify(messages, null, 2), 'utf-8');
}

async function handleContactSubmit(req, res, next) {
  try {
    const { name, email, message } = req.body;

    const entry = {
      name,
      email,
      message,
      receivedAt: new Date().toISOString()
    };

    saveMessage(entry);

    const emailResult = await sendContactEmail({ name, email, message });

    res.status(200).json({
      success: true,
      message: 'Your message has been received. Thank you for reaching out!',
      emailSent: emailResult.sent
    });
  } catch (err) {
    next(err);
  }
}

function healthCheck(req, res) {
  res.status(200).json({ status: 'ok', service: 'jacobdev-portfolio-api' });
}

module.exports = { handleContactSubmit, healthCheck };
