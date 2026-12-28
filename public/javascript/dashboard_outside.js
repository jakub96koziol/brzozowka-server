const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
const dropdowns = document.querySelectorAll('.dropdown');
const slider = document.querySelector('.slider');
import { dashboard_outsideConfig } from "../config/htmlFileConfig.js";

// generowanie pól w pliku HTML w pętli w oparciu o plik konfiguracyjny
const container = document.getElementById("container");

dashboard_outsideConfig.forEach(sensor => {

    const field = document.createElement("div");
    field.className = "field";

    // TITLE
    const titleDiv = document.createElement("div");
    titleDiv.className = "tittle";

    const title = document.createElement("p");
    title.innerText = sensor.field_label;

    titleDiv.appendChild(title);

    // VALUE
    const valueDiv = document.createElement("div");
    valueDiv.className = "value";

    const value = document.createElement("p");
    value.id = sensor.sensor_name;
    value.innerText = `- ${sensor.unit}`;

    valueDiv.appendChild(value);

    // MIN / MAX
    const minMaxDiv = document.createElement("div");
    minMaxDiv.className = "min_max";

    const min = document.createElement("p");
    min.id = "Min" + sensor.sensor_name;
    min.style.color = "blue";
    min.innerText = "-";

    const max = document.createElement("p");
    max.id = "Max" + sensor.sensor_name;
    max.style.color = "red";
    max.innerText = "-";

    minMaxDiv.appendChild(min);
    minMaxDiv.appendChild(max);

    // TENDENCY
    const tendencyDiv = document.createElement("div");
    tendencyDiv.className = "tendency";

    const tendency = document.createElement("p");
    tendency.id = "regresion" + sensor.sensor_name;
    tendency.style.color = "green";
    tendency.innerText = `- ${sensor.unit} / godzinę`;

    tendencyDiv.appendChild(tendency);

    // MINI CHART
    const miniChartDiv = document.createElement("div");
    miniChartDiv.className = "minichart";
    miniChartDiv.id = sensor.id;

    // składanie wszystkiego
    field.appendChild(titleDiv);
    field.appendChild(valueDiv);
    field.appendChild(minMaxDiv);
    field.appendChild(tendencyDiv);
    field.appendChild(miniChartDiv);

    container.appendChild(field);

});

const charts = {}; // tablica instancji dla wykresów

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

// inicjalizacji wykresów i od razu ładowanie opcji wykresów
dashboard_outsideConfig.forEach(cfg => {

    const chart = echarts.init(document.getElementById(cfg.id));
    chart.setOption(createChartOption(cfg.label, cfg.color, cfg.yAxis_min, cfg.yAxis_max));

    charts[cfg.id] = chart;

    window.addEventListener('resize', () => chart.resize());
});

// funkcja tworzenia opcji wykresów

function createChartOption(label, color, yAxis_min, yAxis_max) {
    return {
        grid: {
            left: 5,
            right: 5,
            top: 20,
            bottom: 20,
        },
        tooltip: {

            show: true,
            trigger: 'axis',
            axisPointer: {
                type: 'line',
                lineStyle: {
                    color: 'rgba(255, 255, 255, 0.8)', // kolor pionowej linii
                    width: 1
                }
            }
        },
        dataZoom: [
            {
                type: 'inside',
            }
        ],
        xAxis: {
            type: 'time',
            axisLine: {
                show: true,
                lineStyle: {
                    color: 'rgba(238, 232, 246, 0.7)'
                }
            },
            axisTick: { show: false },
            axisLabel: { show: false },
        },
        yAxis: {
            type: 'value',
            min: yAxis_min,
            max: yAxis_max,
            axisLine: {
                show: true,
                lineStyle: {
                    color: 'rgba(238, 232, 246, 0.7)'
                }
            },

            axisTick: { show: false },
            axisLabel: { show: false },
            splitLine: { show: false }
        },
        series: [
            {
                name: label,
                type: 'line',
                smooth: true,
                symbol: 'none',
                lineStyle: { width: 2, color: color },
                data: [],
            },
        ]
    }
}

//pobieranie danych do pola temperatura zewnętrzna

const FillData = async () => {

    dashboard_outsideConfig.forEach(async (cfg) => {
        try {

            const res = await fetch(`/newcontroller?sensors=${cfg.sensor_name}&modes=last,max,min,lastHourTrend,hours:24`);
            const result = await res.json();


            const sensorData = result.data[cfg.sensor_name];
            const input = sensorData.hours_24
            const max = new Date(sensorData.max[0].time).toLocaleTimeString("pl-PL", {
                hour: "2-digit",
                minute: "2-digit"
            })

            const min = new Date(sensorData.min[0].time).toLocaleTimeString("pl-PL", {
                hour: "2-digit",
                minute: "2-digit"
            })

            const seriesData = input.map(d => [d.time, d.value]);

            if (sensorData?.last[0]?.value != null) {

                if (cfg.sensor_name == "Pressure") {
                    document.getElementById(cfg.sensor_name).innerText = `${(sensorData.last[0].value).toFixed(0)} ${cfg.unit}`;
                } else {
                    document.getElementById(cfg.sensor_name).innerText = `${sensorData.last[0].value} ${cfg.unit}`;
                }
            }

            if (max != null) {
                document.getElementById(`Max${cfg.sensor_name}`).innerText = `max: ${sensorData.max[0].value} ${cfg.unit} o ${max}`;
            }

            if (min != null) {
                document.getElementById(`Min${cfg.sensor_name}`).innerText = `min: ${sensorData.min[0].value} ${cfg.unit} o ${min}`;
            }


            if (sensorData?.lastHourTrend[0]?.slope != null) {
                document.getElementById(`regresion${cfg.sensor_name}`).innerText = `${sensorData.lastHourTrend[0].slope} ${cfg.unit} / godzinę`;
            }

            if (sensorData?.hours_24?.length) {


                const chart = charts[cfg.id];

                chart.setOption({
                    series: [{
                        type: 'line',
                        data: seriesData

                    }]
                });
            }

        } catch (err) {
            console.error(`Błąd dla czujnika: ${cfg.sensor_name}`, err);
        }
    });

};


FillData();

setInterval(() => {
    FillData();
}, 60000);


