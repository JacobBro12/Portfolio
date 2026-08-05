const express = require('express');
const cors = require('cors');

const config = require('./config/env');
const contactRoutes = require('./routes/contactRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({ message: 'JacobDev portfolio API is running.' });
});

app.use('/api', contactRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`JacobDev API is running on http://localhost:${config.port}`);
  console.log(`Email sending is ${config.isEmailConfigured ? 'ENABLED' : 'DISABLED (set EMAIL_USER / EMAIL_PASS in .env to enable)'}`);
});
