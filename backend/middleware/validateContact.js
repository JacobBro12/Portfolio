const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContact(req, res, next) {
  const { name, email, message } = req.body;
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long.');
  }

  if (!email || typeof email !== 'string' || !emailPattern.test(email.trim())) {
    errors.push('A valid email address is required.');
  }

  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    errors.push('Message must be at least 10 characters long.');
  }

  if (name && name.length > 100) {
    errors.push('Name is too long.');
  }

  if (message && message.length > 5000) {
    errors.push('Message is too long.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  req.body.name = name.trim();
  req.body.email = email.trim();
  req.body.message = message.trim();

  next();
}

module.exports = validateContact;
