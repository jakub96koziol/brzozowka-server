// plik konfiguracyjny na index.js
export const indexConfig = [
    {
        sensor_name: 'TemperatureOutside',
        unit: '°C', // jednostka danych na wykresie
    },
    {
        sensor_name: 'HumidityOutside',
        unit: '%',
    },
    {
        sensor_name: 'Pressure',
        unit: 'hPa',
    },

    {
        sensor_name: 'TemperatureLivingRoom',
        unit: '°C',
    },

    {
        sensor_name: 'HumidityLivingRoom',
        unit: '%',
    },

    {
        sensor_name: 'RainTankLevel',
        unit: '%',
    },

];

//plik konfiguracyjny dla dashboard_outside.js
export const dashboard_outsideConfig = [
    {
        id: 'minichartTemperatureOutside', //id diva w którym jest wykres
        sensor_name: 'TemperatureOutside', //opis sensora
        label: 'Temperatura', // etykieta danych na wykresie
        unit: '°C', // jednostka danych na wykresie
        color: 'red', // kolor wykresu
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Temperatura na zewnątrz" //pole HTML
    },
    {
        id: 'minichartHumidityOutside',
        sensor_name: 'HumidityOutside',
        label: 'Wilgotność',
        unit: '%',
        color: 'red',
        yAxis_min: 35,
        yAxis_max: 120,

        field_label: "Wilgotność na zewnatrz" //pole HTML
    },

    {
        id: 'minichartPressure',
        sensor_name: 'Pressure',
        label: 'Ciśnienie',
        unit: 'hPa',
        color: 'red',
        yAxis_min: 900,
        yAxis_max: 1100,

        field_label: "Ciśnienie względne" //pole HTML
    },

    {
        id: 'minichartSoilMoisture',
        sensor_name: 'SoilMoisture',
        label: 'Wilgotność gleby',
        unit: '%',
        color: 'red',
        yAxis_min: null,
        yAxis_max: 120,

        field_label: "Wilgotność gleby" //pole HTML
    },

    {
        id: 'minichartRainTankTemperature',
        sensor_name: 'RainTankTemperature',
        label: 'Temperatura',
        unit: '°C',
        color: 'red',
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Temperatura przy zbiorniku" //pole HTML
    },

    {
        id: 'minichartRainTankLevel',
        sensor_name: 'RainTankLevel',
        label: 'Zapełnienie',
        unit: '%',
        color: 'red',
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Poziom w zbiorniku" //pole HTML
    },

    {
        id: 'minichartRainTankBattery',
        sensor_name: 'RainTankBattery',
        label: 'POziom baterii',
        unit: '%',
        color: 'red',
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Poziom baterii" //pole HTML
    }
];

//plik konfiguracyjny dla dashboard_inside.js
export const dashboard_insideConfig = [

    {
        id: 'minichartTemperatureLivingRoom', //id diva w którym jest wykres
        sensor_name: 'TemperatureLivingRoom', //opis sensora
        label: 'Temperatura', // etykieta danych na wykresie
        unit: '°C', // jednostka danych na wykresie
        color: 'red', // kolor wykresu
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Salon - temperatura" //pole HTML
    },
    {
        id: 'minichartHumidityLivingRoom',
        sensor_name: 'HumidityLivingRoom',
        label: 'Wilgotność',
        unit: '%',
        color: 'red',
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Salon - wilgotność" //pole HTML
    },

    {
        id: 'minichartTemperatureComputer', //id diva w którym jest wykres
        sensor_name: 'TemperatureComputer', //opis sensora
        label: 'Temperatura', // etykieta danych na wykresie
        unit: '°C', // jednostka danych na wykresie
        color: 'red', // kolor wykresu
        yAxis_min: 15,
        yAxis_max: 28,

        field_label: "Pokój z komputerem - temp" //pole HTML
    },
    {
        id: 'minichartHumidityComputer',
        sensor_name: 'HumidityComputer',
        label: 'Wilgotność',
        unit: '%',
        color: 'red',
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Pokój z komputerem - temp" //pole HTML
    },

    {
        id: 'minichartTemperatureBedroom', //id diva w którym jest wykres
        sensor_name: 'TemperatureBedroom', //opis sensora
        label: 'Temperatura', // etykieta danych na wykresie
        unit: '°C', // jednostka danych na wykresie
        color: 'red', // kolor wykresu
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Sypialnia - temperatura" //pole HTML
    },
    {
        id: 'minichartHumidityBedroom',
        sensor_name: 'HumidityBedroom',
        label: 'Wilgotność',
        unit: '%',
        color: 'red',
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Sypialnia - wilgotność" //pole HTML
    },

    {
        id: 'minichartTemperatureGarage', //id diva w którym jest wykres
        sensor_name: 'TemperatureGarage', //opis sensora
        label: 'Temperatura', // etykieta danych na wykresie
        unit: '°C', // jednostka danych na wykresie
        color: 'red', // kolor wykresu
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Garaż - temperatura" //pole HTML
    },
    {
        id: 'minichartHumidityGarage',
        sensor_name: 'HumidityGarage',
        label: 'Wilgotność',
        unit: '%',
        color: 'red',
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Garaż - wilgotność" //pole HTML
    },

    {
        id: 'minichartTemperatureLoft', //id diva w którym jest wykres
        sensor_name: 'TemperatureLoft', //opis sensora
        label: 'Temperatura', // etykieta danych na wykresie
        unit: '°C', // jednostka danych na wykresie
        color: 'red', // kolor wykresu
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Strych - temperatura" //pole HTML
    },
    {
        id: 'minichartHumidityLoft',
        sensor_name: 'HumidityLoft',
        label: 'Wilgotność',
        unit: '%',
        color: 'red',
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Strych - wilgotność" //pole HTML
    },

];


//plik konfiguracyjny dla charts_outside.js
export const charts_outsideConfig = [
    {
        id: 'chartTemperatureOutside', //id diva w którym jest wykres
        name: 'TemperatureOutside',
        zoomContainer: 'TemperatureOutside_container_zoom',
        label: 'Temperatura', // etykieta danych na wykresie
        unit: '°C', // jednostka danych na wykresie
        color: 'red', // kolor wykresu
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Temperatura na zewnątrz" //pole HTML

    },
    {
        id: 'chartHumidityOutside',
        name: 'HumidityOutside',
        zoomContainer: 'HumidityOutside_container_zoom',
        label: 'Wilgotność',
        unit: '%',
        color: 'red',
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Wilgotność na zewnatrz" //pole HTML
    },

    {
        id: 'chartPressure',
        name: 'Pressure',
        zoomContainer: 'Pressure_container_zoom',
        label: 'Ciśnienie',
        unit: 'hPa',
        color: 'red',
        yAxis_min: 900,
        yAxis_max: 1100,

        field_label: "Ciśnienie względne" //pole HTML
    },

    {
        id: 'chartSoilMoisture',
        name: 'SoilMoisture',
        zoomContainer: 'SoilMoisture_container_zoom',
        label: 'Wilgotność gleby',
        unit: '%',
        color: 'red',
        yAxis_min: 10,
        yAxis_max: 110,

        field_label: "Wilgotność gleby" //pole HTML
    },

    {
        id: 'chartRainTankLevel',
        name: 'RainTankLevel',
        zoomContainer: 'RainTankLevel_container_zoom',
        label: 'Zapełnienie',
        unit: '%',
        color: 'red',
        yAxis_min: 0,
        yAxis_max: 130,

        field_label: "Poziom zbiornika na deszczówkę" //pole HTML
    },

    {
        id: 'chartRainTankTemperature',
        name: 'RainTankTemperature',
        zoomContainer: 'RainTankTemperature_container_zoom',
        label: 'Temperatura',
        unit: '°C',
        color: 'red',
        yAxis_min: null,
        yAxis_max: null,

        field_label: "Temperatura przy zbiorniku" //pole HTML
    },


];

//plik konfiguracyjny dla charts_inside.js
export const charts_insideConfig = [

    {
        id: 'chartTemperatureLivingRoom', //id diva w którym jest wykres
        name: 'TemperatureLivingRoom',
        zoomContainer: 'TemperatureLivingRoom_container_zoom',
        label: 'Temperatura', // etykieta danych na wykresie
        unit: '°C', // jednostka danych na wykresie
        color: 'red', // kolor wykresu
        yAxis_min: 15,
        yAxis_max: 28,

        field_label: "Salon - temperatura" //pole HTML

    },

    {
        id: 'chartHumidityLivingRoom',
        name: 'HumidityLivingRoom',
        zoomContainer: 'HumidityLivingRoom_container_zoom',
        label: 'Wilgotność',
        unit: '%',
        color: 'red',
        yAxis_min: 40,
        yAxis_max: 75,

        field_label: "Salon - wilgotność" //pole HTML
    },

    {
        id: 'chartTemperatureComputer', //id diva w którym jest wykres
        name: 'TemperatureComputer',
        zoomContainer: 'TemperatureComputer_container_zoom',
        label: 'Temperatura', // etykieta danych na wykresie
        unit: '°C', // jednostka danych na wykresie
        color: 'red', // kolor wykresu
        yAxis_min: 15,
        yAxis_max: 28,

        field_label: "Pokój komputer - temperatura" //pole HTML

    },
    {
        id: 'chartHumidityComputer',
        name: 'HumidityComputer',
        zoomContainer: 'HumidityComputer_container_zoom',
        label: 'Wilgotność',
        unit: '%',
        color: 'red',
        yAxis_min: 40,
        yAxis_max: 75,

        field_label: "Pokój komputer - wilgotność" //pole HTML
    },

    {
        id: 'chartTemperatureBedroom', //id diva w którym jest wykres
        name: 'TemperatureBedroom',
        zoomContainer: 'TemperatureBedroom_container_zoom',
        label: 'Temperatura', // etykieta danych na wykresie
        unit: '°C', // jednostka danych na wykresie
        color: 'red', // kolor wykresu
        yAxis_min: 15,
        yAxis_max: 28,

        field_label: "Sypialnia - temperatura" //pole HTML

    },

    {
        id: 'chartHumidityBedroom',
        name: 'HumidityBedroom',
        zoomContainer: 'HumidityBedroom_container_zoom',
        label: 'Wilgotność',
        unit: '%',
        color: 'red',
        yAxis_min: 20,
        yAxis_max: 75,

        field_label: "Sypialnia - wilgotność" //pole HTML
    },

    {
        id: 'chartTemperatureGarage', //id diva w którym jest wykres
        name: 'TemperatureGarage',
        zoomContainer: 'TemperatureGarage_container_zoom',
        label: 'Temperatura', // etykieta danych na wykresie
        unit: '°C', // jednostka danych na wykresie
        color: 'red', // kolor wykresu
        yAxis_min: 5,
        yAxis_max: 25,

        field_label: "Garaż - temperatura" //pole HTML

    },

    {
        id: 'chartHumidityGarage',
        name: 'HumidityGarage',
        zoomContainer: 'HumidityGarage_container_zoom',
        label: 'Wilgotność',
        unit: '%',
        color: 'red',
        yAxis_min: 10,
        yAxis_max: 75,

        field_label: "Garaż - wilgotność" //pole HTML
    },

    {
        id: 'chartTemperatureLoft', //id diva w którym jest wykres
        name: 'TemperatureLoft',
        zoomContainer: 'TemperatureLoft_container_zoom',
        label: 'Temperatura', // etykieta danych na wykresie
        unit: '°C', // jednostka danych na wykresie
        color: 'red', // kolor wykresu
        yAxis_min: 5,
        yAxis_max: 32,

        field_label: "Strych - temperatura" //pole HTML

    },

    {
        id: 'chartHumidityLoft',
        name: 'HumidityLoft',
        zoomContainer: 'HumidityLoft_container_zoom',
        label: 'Wilgotność',
        unit: '%',
        color: 'red',
        yAxis_min: 0,
        yAxis_max: 75,

        field_label: "Strych- wilgotność" //pole HTML
    },





];