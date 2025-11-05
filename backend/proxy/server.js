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
// --- CORS Configuration ---
// Define specific options for CORS
const corsOptions = {
  // 1. Tell the backend to ONLY trust your frontend's origin
  origin: 'http://localhost:3000', 
  // 2. Tell the backend to allow requests with credentials (our token)
  credentials: true, 
  optionsSuccessStatus: 200 // for legacy browser support
};

// Middleware
//app.use(cors(corsOptions)); // <-- Pass the options to cors
app.use(cors({
    origin: "https://localhost:3000", //frontend origin
    credentials: true,                
  }));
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
