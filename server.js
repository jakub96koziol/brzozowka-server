require('dotenv').config();
const path = require('path');
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const connectDB = require('./config/ConnectDB');
const { raintank } = require('./middleware/RainTank')
const PORT = process.env.PORT;



//Connect to MongoDB
connectDB();

// url decoding
app.use(express.urlencoded({ extended: true }));

//handle JSON files
app.use(express.json());

// obsługa danych ze stacji Ecowitt
app.use("/weather", require('./routes/weather'));

//Żądania ze stron html do controllera
app.use("/newcontroller", require('./routes/new_controller'))

// Hostowanie stron html
app.use('/main', require('./routes/html'));
app.use(express.static(path.join(__dirname, './public')));

mongoose.connection.once('open', () => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    // raintank(); // raintank function to take data from raintank server "mój domek"
});