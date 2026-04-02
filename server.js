const express = require('express');
const cors = require('cors');

const server = express(); // ✅ first create server

server.use(cors()); // ✅ then use middleware
server.use(express.json());

require('dotenv').config();

const userRoutes = require('./routes/userRoutes');
const recordRoutes = require('./routes/recordRoutes');

server.use('/api/users', userRoutes);
server.use('/api/records', recordRoutes);

const initializeDatabase = require('./configurations/db');
initializeDatabase();

server.get('/', (req, res) => {
  res.send('Finance service is active');
});

server.listen(5000, () => {
  console.log('Server started on port 5000');
});