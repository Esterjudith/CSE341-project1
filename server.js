require('dotenv').config();
const express = require('express');
const app = express();
const route = require('./routes/index');
const contactsRoute = require('./routes/contacts');
const connectDB = require('./DB/connection');

app.use(express.json({extended:false}));

// Route
app.use('/', route);
app.use('/contacts', contactsRoute);

const port = process.env.PORT || 3000;

connectDB();
app.listen(port, () => console.log(`Listening on port ${port}`));