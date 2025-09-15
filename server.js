require('dotenv').config();
const express = require('express');
const app = express();
var cors = require('cors')
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json')
const route = require('./routes/index');
const contactsRoute = require('./routes/contacts');
const connectDB = require('./DB/connection');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use(express.json({extended:false}));
app.use(cors())

// Route
app.use('/', route);
app.use('/contacts', contactsRoute);

const port = process.env.PORT || 3000;

connectDB();
app.listen(port, () => console.log(`Listening on port ${port}`));