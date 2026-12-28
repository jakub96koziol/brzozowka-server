require('dotenv').config();
const { default: axios } = require('axios');
const RainTankData = require('../model/RainWater')


const raintankEvent = async () => {
    try {
        const response = await axios.get(process.env.RAINWATER_ID);
        const location = response.data.locations[0];
        const measurement = location.measurement;

        const localDate = new Date(measurement.datatime); // 1. zamiana stringa na date jako obiekt Date ale w formacie nie ISO bo taki idzie z serwera 2025-11-09 21:43:14
        const utcDate = localDate.toISOString(); // 2. zamiana obiektu na format ISO UTC czyli 2025-11-09T20:43:14.000Z ale to sprawia ze staje sie stringiem (patrz na godzine bo sie zmienia)
        const TimeDate = new Date(utcDate); // 3. Zamiana stringa z formatem ISO UTC na obiekt typu Date i taki jest zapisywany do Bazy MongoDB. 


        // Sprawdza czy taki rekord już istnieje w bazie MongoDB
        const exists = await RainTankData.findOne({ created_at: TimeDate });
        if (exists) {
            return;
        }

        await RainTankData.create({

            module_location: location.address.address, // adres czujnika
            created_at: TimeDate, // data i godzina wykonania pomiaru
            measurements: [
                { type: "Percent level", value: measurement.percent, unit: "%" }, //procent wypełnienia zbiornika
                { type: "Centimeter level", value: measurement.cm, unit: "cm" }, // wysokość wody w centymetrach
                { type: "Temperature", value: measurement.temperature, unit: "°C" }, // temepratura na zewnątrz
                { type: "Battery level", value: measurement.batt_level, unit: "%" }, //poziom baterii czujnika
                { type: "Battery volts", value: measurement.volts, unit: "V" }, //poziom baterii czujnika
                { type: "Wifi", value: measurement.rssi, unit: "dB" } // siła wifi
            ]
        })

        console.log("Pomiary Zbiornika Wody zapisane - " + TimeDate);
        console.log("");

    } catch (error) {
        console.error(error)
    }
}


const raintank = () => {

    setInterval(raintankEvent, 60 * 1000 * 1);
}

module.exports = { raintank }


