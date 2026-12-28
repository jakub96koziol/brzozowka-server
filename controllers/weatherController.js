const ModuleData = require("../model/Ecowitt")


const handleWeather = async (req, res) => {

    try {
        const StationID = req.body.PASSKEY; //ID modułu
        
        const UtcDate = req.body.dateutc; // surowa data i czas UTC ze stacij
        const isoDate = UtcDate.replace(" ", "T") + "Z" //zamiana na czas w formacie ISO z "2025-08-15 20:36:56" na "2025-08-15T20:36:56Z"
        const TimeDate = new Date(isoDate); // zmiana na obiekt daty


        const PressureRelatieveEcowitt = parseFloat(req.body.baromrelin); //surowe ciśnienie względne ze stacji zamienione na liczbę - jednostka inHg
        const PressureRelative_hPa = (PressureRelatieveEcowitt * 33.86388640341); //zamiana ciśnienia z inHg na hPa
        const PressureRelative_hPa_rounded = parseFloat(PressureRelative_hPa.toFixed(2)) // zaokrąglenie do 2 miejsca

        const PressureAbsoluteEcowitt = parseFloat(req.body.baromabsin); //surowe ciśnienie bezwzględne ze stacji zamienione na liczbę - jednostka inHg
        const PressureAbsolute_hPa = (PressureAbsoluteEcowitt * 33.86388640341); //zamiana ciśnienia z inHg na hPa
        const PressureAbsolute_hPa_rounded = Number(parseFloat(PressureAbsolute_hPa.toFixed(2))) // zaokrąglenie do 2 miejsca

        const Temp_Computer_Room = req.body.tempinf ? Number(((parseFloat(req.body.tempinf) - 32) * (5 / 9)).toFixed(1)) : null // temperatura w pokoju z komputerem
        const Humidity_Computer_Room = req.body.humidityin ? parseFloat(req.body.humidityin) : null //wilgotność w pokonu z komputerem

        const TempOut = req.body.tempf ? Number(((parseFloat(req.body.tempf) - 32) * (5 / 9)).toFixed(1)) : null // temperatura na zewnątrz
        const HumidityOut = req.body.humidity ? parseFloat(req.body.humidity) : null//wilgotność na zewnątrz

        const Temp_Living_Room = req.body.temp1f ? Number(((parseFloat(req.body.temp1f) - 32) * (5 / 9)).toFixed(1)) : null // temperatura salon
        const HumidityLivingRoom = req.body.humidity1 ? parseFloat(req.body.humidity1) : null //wilgotność salon

        const Temp_Loft = req.body.temp2f ? Number(((parseFloat(req.body.temp2f) - 32) * (5 / 9)).toFixed(1)) : null// temperatura Strych
        const HumidityLoft = req.body.humidity2 ? parseFloat(req.body.humidity2) : null //wilgotność strych

        const Temp_Garage = req.body.temp3f ? Number(((parseFloat(req.body.temp3f) - 32) * (5 / 9)).toFixed(1)) : null; // temperatura garaż
        const HumidityGarage = req.body.humidity3 ? parseFloat(req.body.humidity3) : null; //wilgotność garaż

        const Temp_Bedroom = req.body.temp4f ? Number(((parseFloat(req.body.temp4f) - 32) * (5 / 9)).toFixed(1)) : null // temperatura sypialnia
        const HumidityBedroom = req.body.humidity4 ? parseFloat(req.body.humidity4) : null //wilgotność sypialnia

        const SoilMoisture = req.body.soilmoisture1 ? parseFloat(req.body.soilmoisture1) : null // wilgotnośc gleby



        const record = ModuleData.create({

            moduleID: StationID,
            Created_TimeDate: TimeDate,

            sensors: [
                {
                    sensorId: "GW-2000",
                    sensorDescription: "Czujnik temperatury i wilgotności - Pokój_komputer",
                    measurements: [
                        { type: "temperature", value: Temp_Computer_Room, unit: "°C" },
                        { type: "humidity", value: Humidity_Computer_Room, unit: "%" },
                        { type: "pressureAbsolute", value: PressureAbsolute_hPa_rounded, unit: "hPa" },
                        { type: "pressureRelative", value: PressureRelative_hPa_rounded, unit: "hPa" }
                    ]
                },

                {
                    sensorId: "WH32",
                    sensorDescription: "Czujnik temperatury i wilgotności - Na zewnątrz",
                    measurements: [
                        { type: "temperature", value: TempOut, unit: "°C" },
                        { type: "humidity", value: HumidityOut, unit: "%" }
                    ]
                },

                {
                    sensorId: "WH31",
                    sensorDescription: "Czujnik temperatury i wilgotności - Salon",
                    measurements: [
                        { type: "temperature", value: Temp_Living_Room, unit: "°C" },
                        { type: "humidity", value: HumidityLivingRoom, unit: "%" }
                    ]
                },

                {
                    sensorId: "WH31",
                    sensorDescription: "Czujnik temperatury i wilgotności - Strych",
                    measurements: [
                        { type: "temperature", value: Temp_Loft, unit: "°C" },
                        { type: "humidity", value: HumidityLoft, unit: "%" }
                    ]
                },

                {
                    sensorId: "WH31",
                    sensorDescription: "Czujnik temperatury i wilgotności - Garaż",
                    measurements: [
                        { type: "temperature", value: Temp_Garage ?? null, unit: "°C" },
                        { type: "humidity", value: HumidityGarage ?? null, unit: "%" }
                    ]
                },

                {
                    sensorId: "WH31",
                    sensorDescription: "Czujnik temperatury i wilgotności - Sypialnia",
                    measurements: [
                        { type: "temperature", value: Temp_Bedroom, unit: "°C" },
                        { type: "humidity", value: HumidityBedroom, unit: "%" }
                    ]
                },

                {
                    sensorId: "WH51",
                    sensorDescription: "Czujnik wilgotności gleby - ogród",
                    measurements: [
                        { type: "soil moisture", value: SoilMoisture, unit: "%" }
                    ]
                },
            ]
        })

        res.status(201).send("ok");

        console.log("Zapisano dane " + TimeDate);
        console.log("")

    } catch (error) {

        console.log(error)
    }

}


module.exports = { handleWeather }