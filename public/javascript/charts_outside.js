const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
const dropdowns = document.querySelectorAll('.dropdown');
const slider = document.querySelector('.slider');
import { charts_outsideConfig } from "../config/htmlFileConfig.js";

const charts = {}; // tablica instancji

// generowanie pól wykresów na stronie
const chartsContainer = document.getElementById("container");

charts_outsideConfig.forEach(sensor => {

    // główne pole
    const field = document.createElement("div");
    field.className = "field";

    // --- TITLe ---
    const titleDiv = document.createElement("div");
    titleDiv.className = "tittle";

    const title = document.createElement("p");
    title.innerText = sensor.field_label;

    titleDiv.appendChild(title);

    // --- CHART ---
    const chartDiv = document.createElement("div");
    chartDiv.className = "chart";
    chartDiv.id = sensor.id;

    // --- ZOOM CONTAINER ---
    const zoomContainer = document.createElement("div");
    zoomContainer.className = "container_zoom";
    zoomContainer.id = sensor.zoomContainer;

    const ranges = ["1D", "1T", "1M", "3M", "1R", "All"];

    ranges.forEach(range => {
        const button = document.createElement("div");
        button.innerText = range;

        button.id = `${range}`;

        zoomContainer.appendChild(button);
    });

    // składanie całości
    field.appendChild(titleDiv);
    field.appendChild(chartDiv);
    field.appendChild(zoomContainer);

    chartsContainer.appendChild(field);
});

// obsługa klikania hamburgera
hamburger.addEventListener('click', () => {
    menu.classList.toggle('show');
    hamburger.classList.toggle('active');

    if (menu.classList.contains('show')) {
        slider.classList.add('hidden');
    } else {
        slider.classList.remove('hidden');
    }
});

// Rozwijanie submenu w trybie mobilnym
dropdowns.forEach(dropdown => {
    const button = dropdown.querySelector('.dropdown-button');
    button.addEventListener('click', (e) => {
        if (window.innerWidth <= 820) {
            dropdown.classList.toggle('show-submenu');
        }
    });
});


// obsługa zoom 1D,1T,1M,... wewnątrz wykresów
document.addEventListener("DOMContentLoaded", () => {

    charts_outsideConfig.forEach(cfg => {

        const zoomButtons = document.querySelectorAll(`#${cfg.zoomContainer} div`);

        zoomButtons.forEach(button => {

            button.addEventListener("click", () => {

                zoomButtons.forEach(btn => btn.classList.remove("active"));
                button.classList.add("active");

                const zoomLevel = button.id;
                updateChartZoom(zoomLevel, cfg.name);
            });
        });
    });

});

function updateChartZoom(zoomLevel, chartName) {

    const now = new Date().getTime();
    let startValue;

    switch (zoomLevel) {
        case "1D": startValue = now - (24 * 3600 * 1000); break;
        case "1T": startValue = now - (7 * 24 * 3600 * 1000); break;
        case "1M": startValue = now - (30 * 24 * 3600 * 1000); break;
        case "3M": startValue = now - (90 * 24 * 3600 * 1000); break;

        case "All":
            charts[`chart${chartName}`].setOption({ dataZoom: [{ start: 0, end: 100 }] });
            return;
    }

    charts[`chart${chartName}`].setOption({
        dataZoom: [{
            type: "inside",
            startValue: startValue,
            endValue: now
        }]
    });
}


// inicjalizacji wykresów i od razu ładowanie opcji wykresów
charts_outsideConfig.forEach(cfg => {

    const chart = echarts.init(document.getElementById(cfg.id));
    chart.setOption(createChartOption(cfg.label, cfg.unit, cfg.color, cfg.yAxis_min, cfg.yAxis_max));

    charts[cfg.id] = chart;

    window.addEventListener('resize', () => chart.resize());
});


// funkcja tworzenia opcji wykresów

function createChartOption(label, unit, color, yAxis_min, yAxis_max) {
    return {
        tooltip: {
            show: true,
            trigger: 'axis',
            axisPointer: { type: 'cross' }
        },
        grid: {
            left: "5%",
            right: "5%",
            top: "15%",
            bottom: "5%"
        },
        xAxis: {
            type: 'time',
        },
        yAxis: {
            min: yAxis_min,
            max: yAxis_max,
            type: 'value',
            axisLabel: {
                formatter: `{value} ${unit}`
            }
        },
        dataZoom: [{ type: "inside" }],
        series: [
            {
                name: label,
                type: 'line',
                smooth: true,
                symbol: 'none',
                lineStyle: {
                    width: 2,
                    color: color
                },
                data: [],
                markPoint: {
                    data: [
                        { type: 'max', name: 'Max' },
                        { type: 'min', name: 'Min' }
                    ]
                },
                markLine: {
                    data: [{ type: 'average', name: 'Avg' }],
                    lineStyle: {
                        color: "rgba(12, 201, 12, 1)"
                    }
                }
            }
        ]
    };
}

//przygotowanie danych z AstroEngine do markArea
const AstronomyData = (startArea) => {

    const Area = [];

    const latitude = 50.06568025014913;
    const longitude = 21.026662629692215;
    const elevation = 226;
    const observer = new Astronomy.Observer(latitude, longitude, elevation);

    // pobranie minimalnej daty z bazy
    const StartTime = new Date(startArea);
    // ustawienie godziny na północ
    StartTime.setHours(0, 0, 0, 0);

    // cofnięcie daty o jeden dzien aby ciemny obszar łapał już minimalną date z bazy
    const StartDate = new Date(StartTime.setDate(StartTime.getDate() - 1));
    // ustawienie maksymalnej daty czyli aktualnej daty
    const EndDate = new Date();

    for (let d = StartDate; d < EndDate; d.setDate(d.getDate() + 1)) {

        // początek pola ciemnego czyli nocy 
        let sunset = Astronomy.SearchRiseSet('Sun', observer, -1, d, 1);

        // koniec pola ciemnego czyli nocy
        let d_modify = new Date(d);
        let nextDay = new Date(d_modify.setDate(d_modify.getDate() + 1));

        let sunrise = Astronomy.SearchRiseSet('Sun', observer, +1, nextDay, 1);

        // zapis do tablicy ciemnych pół dla markArea
        Area.push([
            { xAxis: sunset.date.toISOString() },
            { xAxis: sunrise.date.toISOString() }
        ]);

    }

    return Area; // przekazanie tablicy do zmiennej nightArea
}

const TakeData_24h = async (now) => {


    const yesterday = now.getTime() - (24 * 60 * 60 * 1000)

    for (const cfg of charts_outsideConfig) {

        try {
            const res = await fetch(`/newcontroller?sensors=${cfg.name}&modes=minTime,hours:24`);
            const data = await res.json();

            if (cfg.name == "TemperatureOutside") { console.log("wczoraj " + new Date(yesterday).toLocaleString() + " " + " teraz " + new Date(now).toLocaleString()) }

            const firstTime = data.data[cfg.name].minTime[0].time;
            const input = data.data[cfg.name].hours_24;

            const seriesData = input.map(d => [d.time, d.value]);

            const nightArea = AstronomyData(firstTime);
            const chart = charts[cfg.id];

            if (!seriesData) {
                console.warn(`Brak danych w API dla: ${seriesField}`);
                return;
            }

            chart.setOption({
                xAxis: {
                    min: firstTime
                },

                dataZoom: [
                    {
                        startValue: new Date(yesterday).getTime(),
                        endValue: now
                    }
                ],
                series: [
                    {
                        name: cfg.label,
                        data: seriesData,
                        lineStyle: {
                            color: cfg.color
                        },
                        markArea: {
                            itemStyle: {
                                color: "rgba(0,0,0,0.15)"
                            },
                            data: nightArea
                        }
                    }
                ]
            });



        } catch (error) {
            console.log(error);
        }
    };
};

const TakeData_Range_1 = async (now) => {

    for (const cfg of charts_outsideConfig) {

        try {


            let end = now.getTime() - (24 * 3600 * 1000) - 60000;
            end = floorToMinute(end);

            // 20 dni przed end plus 1 minuta
            let start = now.getTime() - (12 * 24 * 3600 * 1000) + 60000;
            start = floorToMinute(start);



            const res = await fetch(`/newcontroller?sensors=${cfg.name}&modes=range:${start}|${end}`);
            const data = await res.json();

            if (cfg.name == "TemperatureOutside") { console.log("start " + new Date(start).toLocaleString() + " || " + "end " + new Date(end).toLocaleString()) }

            // pobranie bieżących danych z wykresu
            const chart = charts[cfg.id];
            const currentOption = chart.getOption();
            const existingData = currentOption.series?.[0]?.data || [];


            const input = data.data[cfg.name].range


            const olderData = input.map(d => [d.time, d.value]);


            if (!olderData) {
                console.warn(`Brak danych w API dla pola: ${cfg.name}`);
                return;
            }

            // doklejenie starszych danych przed obecne
            const merged = [...olderData, ...existingData];

            // aktualizacja wykresu
            chart.setOption({
                series: [
                    {
                        data: merged
                    }
                ]
            });


        } catch (error) {
            console.error(error);
        }


    };


};

const TakeData_Range_2 = async (now) => {


    for (const cfg of charts_outsideConfig) {

        try {


            let end = now.getTime() - (12 * 24 * 3600 * 1000) - 60000;
            end = floorToMinute(end);


            // 20 dni przed end plus 1 minuta
            let start = now.getTime() - (20 * 24 * 3600 * 1000) + 60000;
            start = floorToMinute(start);


            const res = await fetch(`/newcontroller?sensors=${cfg.name}&modes=range:${start}|${end}`);
            const data = await res.json();

            if (cfg.name == "TemperatureOutside") { console.log("start " + new Date(start).toLocaleString() + " || " + "end " + new Date(end).toLocaleString()) }

            // pobranie bieżących danych z wykresu
            const chart = charts[cfg.id];
            const currentOption = chart.getOption();
            const existingData = currentOption.series?.[0]?.data || [];


            const input = data.data[cfg.name].range

            const olderData = input.map(d => [d.time, d.value]);


            if (!olderData) {
                console.warn(`Brak danych w API dla pola: ${cfg.name}`);
                return;
            }

            // doklejenie starszych danych przed obecne
            const merged = [...olderData, ...existingData];

            // aktualizacja wykresu
            chart.setOption({
                series: [
                    {
                        data: merged
                    }
                ]
            });


        } catch (error) {
            console.error(error);
        }


    };


};

const TakeData_Range_3 = async (now) => {


    for (const cfg of charts_outsideConfig) {

        try {

            let end = now.getTime() - (20 * 24 * 3600 * 1000) - 60000;
            end = floorToMinute(end);

            // 20 dni przed end plus 1 minuta
            let start = now.getTime() - (30 * 24 * 3600 * 1000) + 60000;
            start = floorToMinute(start);

            const res = await fetch(`/newcontroller?sensors=${cfg.name}&modes=range:${start}|${end}`);
            const data = await res.json();

            if (cfg.name == "TemperatureOutside") { console.log("start " + new Date(start).toLocaleString() + " || " + "end " + new Date(end).toLocaleString()) }

            // pobranie bieżących danych z wykresu
            const chart = charts[cfg.id];
            const currentOption = chart.getOption();
            const existingData = currentOption.series?.[0]?.data || [];


            const input = data.data[cfg.name].range

            const olderData = input.map(d => [d.time, d.value]);


            if (!olderData) {
                console.warn(`Brak danych w API dla pola: ${cfg.name}`);
                return;
            }

            // doklejenie starszych danych przed obecne
            const merged = [...olderData, ...existingData];

            // aktualizacja wykresu
            chart.setOption({
                series: [
                    {
                        data: merged
                    }
                ]
            });


        } catch (error) {
            console.error(error);
        }


    };


};

const TakeData_Older = async () => {


    for (const cfg of charts_outsideConfig) {

        try {
            const res = await fetch(`/newcontroller?sensors=${cfg.name}&modes=older_hours:720`);
            const data = await res.json();

            const chart = charts[cfg.id];

            const input = data.data[cfg.name].older_hours_720;

            const olderData = input.map(d => [d.time, d.value]);


            if (!olderData) {
                console.warn(`Brak danych w API dla pola: ${cfg.name}`);
                return;
            }

            // pobranie bieżących danych z wykresu
            const currentOption = chart.getOption();
            const existingData = currentOption.series?.[0]?.data || [];


            // doklejenie starszych danych przed obecne
            const merged = [...olderData, ...existingData];

            // aktualizacja wykresu
            chart.setOption({
                series: [
                    {
                        data: merged
                    }
                ]
            });


        } catch (error) {
            console.error(error);
        }


    };


};

const TakeData_Update = async () => {
    try {
        for (const cfg of charts_outsideConfig) {

            const now = new Date().getTime();
            const chart = charts[cfg.id];

            // Pobranie obecnych danych z wykresu
            const option = chart.getOption();
            const existingData = option.series?.[0]?.data || [];

            if (!existingData.length) return;

            // Ostatni timestamp z danego wykresu
            const lastTime = existingData[existingData.length - 1][0];


            const res = await fetch(`/newcontroller?sensors=${cfg.name}&modes=minTime,range:${new Date(lastTime).getTime()}|${now}`);
            const update = await res.json();

            const firstTime = update.data[cfg.name].minTime[0].time;

            const input = update.data[cfg.name].range;
            const updateData = input.map(d => [d.time, d.value]);

            const nightArea = AstronomyData(firstTime);

            // Scalanie danych
            const merged = [...existingData, ...updateData];


            // Aktualizacja wykresu
            chart.setOption({
                series: [{ data: merged }],
                markArea: {
                    itemStyle: { color: "rgba(0,0,0,0.15)" },
                    data: nightArea
                },

                dataZoom: [
                    {
                        endValue: now
                    }
                ],
            });


        };

    } catch (err) {
        console.error(err);
    }
};

async function LoadData() {
    const now = new Date();

    await TakeData_24h(now);
    await TakeData_Range_1(now);
    await TakeData_Range_2(now);
    await TakeData_Range_3(now);
    await TakeData_Older(now);
}

function floorToMinute(ts) {
    const d = new Date(ts);
    d.setSeconds(0, 0);  
    return d.getTime();
}

LoadData();

setInterval(() => {
    TakeData_Update();
}, 60000);













