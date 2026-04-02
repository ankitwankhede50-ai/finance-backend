// basic setup for our finance backend serverr


console.log("DB file loaded"); 

require('dotenv').config();

const userRoutes = require('./routes/userRoutes');
const recordRoutes = require('./routes/recordRoutes');



const express = require('express');
const server = express();
server.use(express.json());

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