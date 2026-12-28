const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
const dropdowns = document.querySelectorAll('.dropdown');
const slider = document.querySelector('.slider');
import { indexConfig } from "../config/htmlFileConfig.js";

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


//pobieranie danych do pól z wynikami
const AllData = async () => {
    try {
        const res = await fetch("/newcontroller?sensors=TemperatureOutside,HumidityOutside,Pressure,TemperatureLivingRoom,HumidityLivingRoom,RainTankLevel&modes=last");
        const data = await res.json();

        indexConfig.forEach(cfg => {
            if (cfg.sensor_name == 'Pressure') {
                document.getElementById(cfg.sensor_name).innerText = (data.data[cfg.sensor_name].last[0].value).toFixed(0) + ` ${cfg.unit}`
            } else {
                document.getElementById(cfg.sensor_name).innerText = data.data[cfg.sensor_name].last[0].value + ` ${cfg.unit}`
            }
        })

    } catch (error) {
        console.log(error)
    }
}


const SunMoonData = () => {


    const latitude = 50.06568025014913;
    const longitude = 21.026662629692215;
    const elevation = 226;
    const observer = new Astronomy.Observer(latitude, longitude, elevation);

    // pobranie minimalnej daty z bazy
    const Time = new Date();
    // ustawienie godziny na północ
    Time.setHours(0, 0, 0, 0);

    let sunrise = Astronomy.SearchRiseSet('Sun', observer, +1, Time, 1);
    let sunset = Astronomy.SearchRiseSet('Sun', observer, -1, Time, 1);
    let moonrise = Astronomy.SearchRiseSet('Moon', observer, +1, Time, 1);
    let moonset = Astronomy.SearchRiseSet('Moon', observer, -1, Time, 1);

    const sunriseTime = sunrise.date.toLocaleTimeString('pl-PL', {
        timeZone: 'Europe/Warsaw',
        hour: '2-digit',
        minute: '2-digit'
    });

    document.getElementById('Sunrise').innerText = sunriseTime;

    const sunsetTime = sunset.date.toLocaleTimeString('pl-PL', {
        timeZone: 'Europe/Warsaw',
        hour: '2-digit',
        minute: '2-digit'
    });

    document.getElementById('Sunset').innerText = sunsetTime;

    const moonriseTime = moonrise.date.toLocaleTimeString('pl-PL', {
        timeZone: 'Europe/Warsaw',
        hour: '2-digit',
        minute: '2-digit'
    });

    document.getElementById('Moonrise').innerText = moonriseTime;

    const moonsetTime = moonset.date.toLocaleTimeString('pl-PL', {
        timeZone: 'Europe/Warsaw',
        hour: '2-digit',
        minute: '2-digit'
    });

    document.getElementById('Moonset').innerText = moonsetTime;

}

AllData();
SunMoonData();


setInterval(() => {

    AllData();
    SunMoonData();


}, 60000);




