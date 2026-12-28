const mongoose = require('mongoose');

const measurementSchema = new mongoose.Schema({
    type: { type: String }, // np. temperature, humidity
    value: { type: Number, default: null },
    unit: { type: String }, // 
});

const sensorSchema = new mongoose.Schema({
    sensorId: { type: String }, // ID czujnika w module
    sensorDescription: { type: String }, // opis czujnika
    measurements: [measurementSchema] // tablica pomiarów
});

const moduleSchema = new mongoose.Schema({
    moduleID: { type: String }, // unikalny adres modułu Ecowitt
    Created_TimeDate: { type: Date },
    sensors: [sensorSchema], // tablica czujników w module

});


module.exports = mongoose.model('ModuleData', moduleSchema);

