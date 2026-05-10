const path = require('path');
const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const downloadRoutes = require('./routes/downloadRoutes');
const { notFound, errorHandler } = require('./middlewares/errorMiddleware');
const { ensureTempDirectory, cleanupOldTempFiles } = require('./utils/deleteTempFiles');

const app = express();
const port = process.env.PORT || 5000;
const tempFolder = path.join(__dirname, 'temp');
const origin = process.env.CLIENT_URL || '*';

ensureTempDirectory(tempFolder);
cleanupOldTempFiles(tempFolder, 5 * 60 * 1000);

if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

app.use(helmet());
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('tiny'));

const corsOptions = {
  origin: (incomingOrigin, callback) => {
    if (!incomingOrigin || origin === '*') {
      callback(null, true);
      return;
    }

    callback(null, incomingOrigin === origin);
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.use('/api', downloadRoutes);
app.use('/temp', express.static(tempFolder));

app.use(notFound);
app.use(errorHandler);

const server = app.listen(port, () => {
  console.log(`TokDrop backend running on port ${port}`);
});

process.on('unhandledRejection', (error) => {
  console.error('Unhandled rejection:', error);
  server.close(() => process.exit(1));
});
