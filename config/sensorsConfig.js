module.exports = {
    TemperatureOutside: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Na zewnątrz",
        measurementType: "temperature",
        timeField: "Created_TimeDate"
    },
    HumidityOutside: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Na zewnątrz",
        measurementType: "humidity",
        timeField: "Created_TimeDate"
    },

    Pressure: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Pokój_komputer",
        measurementType: "pressureRelative",
        timeField: "Created_TimeDate"
    },

    TemperatureComputer: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Pokój_komputer",
        measurementType: "temperature",
        timeField: "Created_TimeDate"
    },
    HumidityComputer: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Pokój_komputer",
        measurementType: "humidity",
        timeField: "Created_TimeDate"
    },

    SoilMoisture: {
        model: "ModuleData",
        sensorDescription:  "Czujnik wilgotności gleby - ogród",
        measurementType: "soil moisture",
        timeField: "Created_TimeDate"
    },

    TemperatureBedroom: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Sypialnia",
        measurementType: "temperature",
        timeField: "Created_TimeDate"
    },

    HumidityBedroom: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Sypialnia",
        measurementType: "humidity",
        timeField: "Created_TimeDate"
    },

    TemperatureGarage: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Garaż",
        measurementType: "temperature",
        timeField: "Created_TimeDate"
    },

    HumidityGarage: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Garaż",
        measurementType: "humidity",
        timeField: "Created_TimeDate"
    },

    TemperatureLoft: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Strych",
        measurementType: "temperature",
        timeField: "Created_TimeDate"
    },

    HumidityLoft: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Strych",
        measurementType: "humidity",
        timeField: "Created_TimeDate"
    },

    TemperatureLivingRoom: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Salon",
        measurementType: "temperature",
        timeField: "Created_TimeDate"
    },

    HumidityLivingRoom: {
        model: "ModuleData",
        sensorDescription: "Czujnik temperatury i wilgotności - Salon",
        measurementType: "humidity",
        timeField: "Created_TimeDate"
    },

    RainTankLevel: {
        model: "RainTankData",
        sensorDescription: null,
        measurementType: "Percent level",
        timeField: "created_at"
    },

    RainTankTemperature: {
        model: "RainTankData",
        sensorDescription: null,
        measurementType: "Temperature",
        timeField: "created_at"
    },

    RainTankMetrics: {
        model: "RainTankData",
        sensorDescription: null,
        measurementType: "Centimeter level",
        timeField: "created_at"
    },

    RainTankBattery: {
        model: "RainTankData",
        sensorDescription: null,
        measurementType: "Battery level",
        timeField: "created_at"
    },

    RainTankVolts: {
        model: "RainTankData",
        sensorDescription: null,
        measurementType: "Battery volts",
        timeField: "created_at"
    },

    RainTankWifi: {
        model: "RainTankData",
        sensorDescription: null,
        measurementType: "Wifi",
        timeField: "created_at",
    },
};

