const fs = require('fs');
const https = require('https');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const routes = require('./routes');
const connectDB = require('./config/database'); // <-- your DB connect function
const config = require('./config/config');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api', routes);

// Connect to MongoDB
connectDB(config.MONGO_URI)
  .then(() => {
    // Start HTTPS server only after DB is connected
    const httpsOptions = {
      key: fs.readFileSync('./ssl/key.pem'),
      cert: fs.readFileSync('./ssl/cert.pem')
    };

    https.createServer(httpsOptions, app).listen(config.PORT, () => {
      console.log(`Secure server running at https://localhost:${config.PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
