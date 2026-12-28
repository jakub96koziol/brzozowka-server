const mongoose = require('mongoose');

const measurementSchema = new mongoose.Schema({
    type:{type:String},
    value: { type: Number},
    unit: { type: String}, 
});

const globalSchema = new mongoose.Schema({
    module_location: { type: String}, // level, temperature,...
    created_at:{ type: Date},
    measurements: [measurementSchema] // measurements aray
});

module.exports = mongoose.model('RainTankData', globalSchema);

