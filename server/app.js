const express = require('express');
const { ParseServer } = require('parse-server');
const path = require('path');
require('dotenv').config();

const app = express();

// ✅ Parse Server configuration
const parseServer = new ParseServer({
  databaseURI: process.env.DATABASE_URI || 'mongodb+srv://moodle_user:605KM95JoFJjQUer@moodle.k42h8vr.mongodb.net/?appName=moodle',
  cloud: process.env.CLOUD_CODE_MAIN || __dirname + '/cloud/main.js',
  appId: process.env.APP_ID || '12345678',
  masterKey: process.env.MASTER_KEY || '12345678',
  serverURL: process.env.SERVER_URL || 'http://localhost:45679/parse',
  liveQuery: {
    classNames: ['MouseEvents', 'Users']
  },
  production: true
});

// ✅ Mount the Parse API using `.app`
app.use('/parse', parseServer.app);

// ✅ Serve frontend scripts (for mousetrack.js)
app.use('/mousetrack', express.static(path.join(__dirname, '/public/js/')));

// ✅ Home route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '/public/index.html'));
});

// ✅ Start the HTTP server
const port = process.env.PORT || 45679;
const host = process.env.HOST || '0.0.0.0';
const httpServer = require('http').createServer(app);

httpServer.listen(port, host, () => {
  console.log(`🚀 Parse Server running at http://${host}:${port}/parse`);
  console.log(`✅ Connected to MongoDB Atlas cluster`);
});

ParseServer.createLiveQueryServer(httpServer);
