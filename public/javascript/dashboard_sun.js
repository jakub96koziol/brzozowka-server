const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
const dropdowns = document.querySelectorAll('.dropdown');
const slider = document.querySelector('.slider');
const SunALT = document.getElementById('sunALT')
const SunAZ = document.getElementById('sunAZ')
const SunLocalNoon = document.getElementById('sunLocalNoon')
const SunALTNoon = document.getElementById('sunALTNoon')
const SunAZNoon = document.getElementById('sunAZNoon')
const TimeToSunLocalNoon = document.getElementById('TimeToSunLocalNoon')
const SunSet = document.getElementById('sunSet')
const TimeToSunSet = document.getElementById('TimeToSunSet')
const SunAZSet = document.getElementById('sunAZSet')
const SunRise = document.getElementById('sunRise')
const TimeToSunRise = document.getElementById('TimeToSunRise')
const SunAZRise = document.getElementById('sunAZRise')
const SunRiseTimeToday = document.getElementById('SunRiseTimeToday')
const SunRiseAZToday = document.getElementById('SunRiseAZToday')
const SunSetTimeToday = document.getElementById('SunSetTimeToday')
const SunSetAZToday = document.getElementById('SunSetAZToday')
const SunRiseTimeYesterday = document.getElementById('SunRiseTimeYesterday')
const SunRiseAZYesterday = document.getElementById('SunRiseAZYesterday')
const SunSetTimeYesterday = document.getElementById('SunSetTimeYesterday')
const SunSetAZYesterday = document.getElementById('SunSetAZYesterday')
const SunRiseTimeTomorrow = document.getElementById('SunRiseTimeTomorrow')
const SunRiseAZTomorrow = document.getElementById('SunRiseAZTomorrow')
const SunSetTimeTomorrow = document.getElementById('SunSetTimeTomorrow')
const SunSetAZTomorrow = document.getElementById('SunSetAZTomorrow')
const YesterdayDay = document.getElementById('YesterdayDay')
const TodayDay = document.getElementById('TodayDay')
const TomorrowDay = document.getElementById('TomorrowDay')
const TomorrowIncrease = document.getElementById('TomorrowIncrease')
const TodayIncrease = document.getElementById('TodayIncrease')
const YesterdayIncrease = document.getElementById('YesterdayIncrease')
const YesterdayNight = document.getElementById('YesterdayNight')
const TodayNight = document.getElementById('TodayNight')
const TomorrowNight = document.getElementById('TomorrowNight')
const SpringDate = document.getElementById('SpringDate')
const SpringTime = document.getElementById('SpringTime')
const SpringDay = document.getElementById('SpringDay')
const SpringRest = document.getElementById('SpringRest')
const SummerDate = document.getElementById('SummerDate')
const SummerTime = document.getElementById('SummerTime')
const SummerDay = document.getElementById('SummerDay')
const SummerRest = document.getElementById('SummerRest')
const AutumnDate = document.getElementById('AutumnDate')
const AutumnTime = document.getElementById('AutumnTime')
const AutumnDay = document.getElementById('AutumnDay')
const AutumnRest = document.getElementById('AutumnRest')
const WinterDate = document.getElementById('WinterDate')
const WinterTime = document.getElementById('WinterTime')
const WinterDay = document.getElementById('WinterDay')
const WinterRest = document.getElementById('WinterRest')
const SunPhase = document.getElementById('sunPhase')
const TodayShorterThanLongest = document.getElementById('TodayShorterThanLongest')
const TodayLongerThanShortest = document.getElementById('TodayLongerThanShortest')
const Timecheckbox = document.getElementById("TimeCheckBox");
const { DateTime } = luxon;
let yearlySunDayCache = null; //zmienna dla wyliczenia najdłuższegi i najkrótszego dnia roku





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


// warstwa danych: współrzędne, czas, data, wysokość npm

let latitude = 51.06578400000001;
let longitude = 21.026751;
let elevation = 226;
let observer = new Astronomy.Observer(latitude, longitude, elevation);
let zone = "Europe/Warsaw";
export let now_local = DateTime.now().setZone(zone);

let time = null;
let eq = null;
let parameter = null;





//-------------------NASŁUCHIWANIE ZMIAN------EventListener------------
//---------------------------------------------------------------------

//zmiana inputów współrzednych geograficznych
document.querySelectorAll('.coord-row input').forEach(input => {
    input.addEventListener('input', updateDataLayer);
});

window.addEventListener("globeCoordinatesChanged", async (event) => {
    latitude = event.detail.latitude;
    longitude = event.detail.longitude;


    // szerokość (latitude)
    document.getElementById("lat_deg").value = (toDMS(latitude)).degrees;
    document.getElementById("lat_min").value = (toDMS(latitude)).minutes;
    document.getElementById("lat_sec").value = (toDMS(latitude)).seconds;

    // długość (longitude)
    document.getElementById("lon_deg").value = (toDMS(longitude)).degrees;
    document.getElementById("lon_min").value = (toDMS(longitude)).minutes;
    document.getElementById("lon_sec").value = (toDMS(longitude)).seconds;

    await updateDataLayer();

    notifyGlobe();
});

//zmiana inputów daty i czasu
document.querySelectorAll('.DataTime-input input').forEach(input => {
    input.addEventListener('input', updateDataLayer);
});


//zmiana inputa wysokości na poziomem morza
document.getElementById('ElevationValue').addEventListener('input', updateDataLayer);

//kliknięcie na napis współrzędne geograficzne co daje współrzędne urzytkownika
document.getElementById("getLocation").addEventListener("click", () => {
    if (!navigator.geolocation) {
        alert("Geolokalizacja nie jest wspierana");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            latitude = position.coords.latitude;
            longitude = position.coords.longitude;

            observer = new Astronomy.Observer(latitude, longitude, elevation);

            const lat = toDMS(latitude);
            const lon = toDMS(longitude);

            // szerokość (latitude)
            document.getElementById("lat_deg").value = lat.degrees;
            document.getElementById("lat_min").value = lat.minutes;
            document.getElementById("lat_sec").value = lat.seconds;

            // długość (longitude)
            document.getElementById("lon_deg").value = lon.degrees;
            document.getElementById("lon_min").value = lon.minutes;
            document.getElementById("lon_sec").value = lon.seconds;

            updateDataLayer();

        },
        (error) => {
            if (error.code === 1) {
                alert("Odmówiłeś dostępu do lokalizacji");
            } else {
                alert("Nie udało się pobrać lokalizacji");
            }
            console.error(error);
        }
    );
});

//--------------------------------------------------------------------
//--------------------------------------------------------------------




const dateTimeIds = [
    "day",
    "month",
    "year",
    "hour",
    "minute",
    "second"
];

const dateTimeInputs = dateTimeIds.map(id =>
    document.getElementById(id)
);



// Pobranie daty i czasu z inputów
function updateLocalDateTime() {
    if (Timecheckbox.checked === true) return;

    const values = {};

    for (const id of dateTimeIds) {
        const input = document.getElementById(id);

        if (input.value.trim() === "") {

            return;
        }

        values[id] = Number(input.value);

        if (!Number.isInteger(values[id])) {

            return;
        }
    }

    // Walidacja zakresów
    if (
        values.year < 1 ||
        values.month < 1 || values.month > 12 ||
        values.day < 1 || values.day > 31 ||
        values.hour < 0 || values.hour > 23 ||
        values.minute < 0 || values.minute > 59 ||
        values.second < 0 || values.second > 59
    ) {

        return;
    }

    const dt = DateTime.fromObject({
        year: values.year,
        month: values.month,
        day: values.day,
        hour: values.hour,
        minute: values.minute,
        second: values.second
    }, {
        zone: zone
    });

    // Sprawdzenie daty kalendarzowej
    if (
        !dt.isValid ||
        dt.year !== values.year ||
        dt.month !== values.month ||
        dt.day !== values.day ||
        dt.hour !== values.hour ||
        dt.minute !== values.minute ||
        dt.second !== values.second
    ) {

        console.error("Nieprawidłowa data lub czas.");
        return;
    }

    now_local = dt;

    if (updateSunPositionCallback) {
        updateSunPositionCallback();
    }
}


// Obsługa ręcznej zmiany inputów czasu i daty
dateTimeInputs.forEach(input => {
    input.addEventListener("input", updateLocalDateTime);
});


function notifyGlobe() {

    // =====================================
    // 1. AKTUALNE POŁOŻENIE SŁOŃCA
    // =====================================

    const eq = Astronomy.Equator("Sun", time, observer, true, true);

    const parameter = Astronomy.Horizon(time, observer, eq.ra, eq.dec);

    // =====================================
    // 1A.  FAZA DNIA
    // =====================================

    const time_before = new Date(time.getTime() - 60000);
    const eq_before = Astronomy.Equator("Sun", time_before, observer, true, true);
    const parameter_before = Astronomy.Horizon(time_before, observer, eq_before.ra, eq_before.dec);

    let phase;

    if (parameter.altitude >= 0) {
        phase = "Dzień"
    }
    else if (parameter.altitude < 0 && parameter.altitude > -6) {
    }

    // =====================================
    // 2. WSCHÓD I ZACHÓD SŁOŃCA
    // =====================================

    const SunRiseTime = Astronomy.SearchRiseSet("Sun", observer, +1, time, 7);

    const SunSetTime = Astronomy.SearchRiseSet("Sun", observer, -1, time, 7);

    // Konwersja na czas lokalny
    const SunRiseLocal = SunRiseTime
        ? DateTime.fromJSDate(SunRiseTime.date, { zone })
        : null;

    const SunSetLocal = SunSetTime
        ? DateTime.fromJSDate(SunSetTime.date, { zone })
        : null;

    // =====================================
    // 3. FORMATOWANIE DATY
    // =====================================

    function formatEvent(eventTime) {

        if (!eventTime) {
            return "Brak wschodu/zachodu";
        }

        const today = now_local.startOf("day");
        const eventDay = eventTime.startOf("day");

        const daysDifference = Math.round(
            eventDay.diff(today, "days").days
        );

        if (daysDifference === 0) {
            return `dziś o ${eventTime.toFormat("HH:mm:ss")}`;
        }

        if (daysDifference === 1) {
            return `jutro o ${eventTime.toFormat("HH:mm:ss")}`;
        }

        return eventTime.toFormat("dd.MM.yyyy HH:mm:ss");
    }

    // =====================================
    // 4. WYSŁANIE DANYCH DO GLOBU
    // =====================================


    const sunState = getSunState(now_local, observer);


    window.dispatchEvent(new CustomEvent("astronomyUpdated", {
        detail: {
            latitude,
            longitude,

            altitude: parameter.altitude,
            azimuth: parameter.azimuth,

            sunrise: formatEvent(SunRiseLocal),
            sunset: formatEvent(SunSetLocal),

            zone: zone,

            SunPhase: sunState
        }
    }));





}

//-------------------------------------------------------------
// FUNKCJE DLA LICZENIA FAZY DNIA  - DZIEŃ, NOC, ŚWIT, ZMIERZCH
//-------------------------------------------------------------




const polarCache = {
    key: null,
    state: null
};

// Geometryczna wysokość środka Słońca
function getSunAltitude(date, observer) {
    const eq = Astronomy.Equator(
        "Sun", date, observer, true, true
    );

    return Astronomy.Horizon(
        date, observer, eq.ra, eq.dec, null
    ).altitude;
}

function getSunState(now_local, observer) {

    const now = now_local.toJSDate();
    const altitude = getSunAltitude(now, observer);

    // 1. Kierunek ruchu Słońca
    const before = getSunAltitude(
        new Date(now.getTime() - 60000), observer
    );

    const after = getSunAltitude(
        new Date(now.getTime() + 60000), observer
    );

    const rising = after > before;

    // 2. Aktualna faza oświetlenia
    let phase;

    if (altitude >= -0.833) {
        phase = "Dzień";
    } else if (altitude >= -6) {
        phase = rising ? "Świt cywilny" : "Zmierzch cywilny";
    } else if (altitude >= -12) {
        phase = rising ? "Świt żeglarski" : "Zmierzch żeglarski";
    } else if (altitude >= -18) {
        phase = rising ? "Świt astronomiczny" : "Zmierzch astronomiczny";
    } else {
        phase = "Noc astronomiczna";
    }

    // 3. Poza obszarami polarnymi
    if (Math.abs(observer.latitude) < 65) {
        return phase;
    }

    // 4. Klucz cache: data, strefa, współrzędne
    const cacheKey = [
        now_local.toISODate(),
        now_local.zoneName,
        observer.latitude,
        observer.longitude,
        observer.height
    ].join("|");

    // 5. Obliczenia tylko gdy cache jest nieaktualny
    if (polarCache.key !== cacheKey) {

        const start = now_local.startOf("day");
        const end = start.plus({ days: 1 });

        const startMs = start.toMillis();
        const endMs = end.toMillis();

        const durationDays =
            (endMs - startMs) / 86400000;

        const sunrise = Astronomy.SearchRiseSet(
            "Sun", observer, +1,
            start.toJSDate(), durationDays
        );

        const sunset = Astronomy.SearchRiseSet(
            "Sun", observer, -1,
            start.toJSDate(), durationDays
        );

        const isInDay = result =>
            result !== null &&
            result.date.getTime() >= startMs &&
            result.date.getTime() < endMs;

        let state = null;

        if (!isInDay(sunrise) && !isInDay(sunset)) {

            const middle = new Date(
                (startMs + endMs) / 2
            );

            const middleAltitude =
                getSunAltitude(middle, observer);

            state = middleAltitude >= -0.833
                ? "Dzień polarny"
                : "Noc polarna";
        }

        // Zapis wyniku do cache
        polarCache.key = cacheKey;
        polarCache.state = state;
    }

    // 6. Zwrócenie gotowego tekstu
    if (polarCache.state === "Dzień polarny") {
        return "Dzień polarny";
    }

    if (polarCache.state === "Noc polarna") {
        return `Noc polarna - ${phase}`;
    }

    return phase;
}



async function updateDataLayer() {

    // Szerokość geograficzna
    const latDeg = Number(document.getElementById("lat_deg").value);
    const latMin = Number(document.getElementById("lat_min").value);
    const latSec = Number(document.getElementById("lat_sec").value);

    // Długość geograficzna
    const lonDeg = Number(document.getElementById("lon_deg").value);
    const lonMin = Number(document.getElementById("lon_min").value);
    const lonSec = Number(document.getElementById("lon_sec").value);

    elevation = Number(document.getElementById("ElevationValue").value);

    // Zamiana stopni/minut/sekund na stopnie dziesiętne
    latitude = (latDeg < 0 ? -1 : 1) *
        (Math.abs(latDeg) + latMin / 60 + latSec / 3600);

    longitude = (lonDeg < 0 ? -1 : 1) *
        (Math.abs(lonDeg) + lonMin / 60 + lonSec / 3600);


    observer = new Astronomy.Observer(latitude, longitude, elevation);

    // Pobranie strefy czasowej
    const res = await fetch("/newcontroller/timezone", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            latitude,
            longitude
        })
    });

    const data = await res.json();

    zone = data.zone;

    now_local = DateTime.now().setZone(zone);

    document.querySelector('.ZoneValue').textContent = zone

    if (Timecheckbox.checked === false) {

        // liczenie daty i czasu lokalnego dla aktualnej strefy czasowej wyliczanej z aktualnych współrzędnych

        //wprowadzanie daty i czasu dla lokalnej strefy do strony html
        document.getElementById('year').value = now_local.c.year
        document.getElementById('month').value = now_local.c.month
        document.getElementById('day').value = now_local.c.day
        document.getElementById('hour').value = now_local.c.hour
        document.getElementById('minute').value = now_local.c.minute
        document.getElementById('second').value = now_local.c.second

    }

}

// pierwsze wykonanie funkcji updateDateLayer

updateDataLayer()


const container = document.getElementById('sun-canvas');

let updateSunPositionCallback = null;

(async () => {

    const app = new PIXI.Application();

    await app.init({
        resizeTo: container,
        backgroundAlpha: 0.5,
        antialias: true
    });

    container.appendChild(app.canvas);

    const sun = new PIXI.Graphics();
    app.stage.addChild(sun);

    function drawSun() {
        sun.clear();

        let sunSize = 0;

        if (app.screen.width < 500) {
            sunSize = 0.03 * app.screen.height;
        } else {
            sunSize = 0.011 * app.screen.width
        }

        sun.beginFill(0xffea00)
        sun.drawCircle(0, sunSize, sunSize)
        sun.endFill()
    }

    const altGraphics = new PIXI.Graphics();
    const altLabels = new PIXI.Container();

    app.stage.addChild(altGraphics);
    app.stage.addChild(altLabels);

    function drawAltitudeGrid() {

        altGraphics.clear();
        altLabels.removeChildren();


        const style = new PIXI.TextStyle({
            fill: '#ffffff',
            fontSize: 12,
            alpha: 0.6
        });

        let shift = null;

        if (app.screen.height < 500) {
            shift = 20;
        } else {
            shift = 10;
        }

        for (let alt = 0; alt <= 90; alt += shift) {

            const y = altitudeToY(alt, app.screen.height);

            // linia wysokości
            altGraphics.lineStyle(1, 0xffffff, 0.2);
            altGraphics.moveTo(0, y);
            altGraphics.lineTo(app.screen.width, y);
            altGraphics.stroke();

            if (alt == 0) {
                const label = new PIXI.Text(`${alt}°`, style);

                label.x = 6;
                label.y = y - 11 - label.height / 2;

                altLabels.addChild(label);

            } else {

                const label = new PIXI.Text(`${alt}°`, style);

                label.x = 6;
                label.y = y + 9 - label.height / 2;

                altLabels.addChild(label);
            }


        }

    }

    const azGraphics = new PIXI.Graphics();
    const azLabels = new PIXI.Container();

    app.stage.addChild(azGraphics);
    app.stage.addChild(azLabels);

    function drawAzimuthGrid() {

        azGraphics.clear();
        azLabels.removeChildren();

        const style = new PIXI.TextStyle({
            fill: '#ffffff',
            fontSize: 12,
            alpha: 0.6
        });

        let shift = null;

        if (app.screen.width < 700) {
            shift = 50;
        } else {
            shift = 30;
        }

        for (let az = 0; az <= 360; az += shift) {
            const x = azimuthToX(az, app.screen.width);

            azGraphics.lineStyle(1, 0xffffff, 0.2);
            azGraphics.moveTo(x, 0);
            azGraphics.lineTo(x, app.screen.height);
            azGraphics.stroke();

            const label = new PIXI.Text(`${az}°`, style);
            label.x = x - 13 - label.width / 2;
            label.y = app.screen.height - label.height - 4;

            azLabels.addChild(label);
        }
    }

    function redraw() {
        drawSun();
        drawAltitudeGrid();
        drawAzimuthGrid();


        if (parameter.altitude >= 0) {
            SunWay();
        } else {
            point.clear();
        }

    }

    let lastWidth = app.screen.width;
    let lastHeight = app.screen.height;

    app.ticker.add(() => {
        const { width, height } = app.screen;

        if (width !== lastWidth || height !== lastHeight) {
            lastWidth = width;
            lastHeight = height;
            redraw();
        }
    });

    const point = new PIXI.Graphics();
    app.stage.addChild(point);

    function SunWay() {

        point.clear();

        const points = [];
        const start = now_local.startOf("day").toJSDate();

        start.setHours(0, 0, 0, 0);

        for (let minutes = 0; minutes < 1440; minutes += 5) {

            const t = new Date(start.getTime() + minutes * 60000);

            const eq = Astronomy.Equator("Sun", t, observer, true, true);
            const parameter = Astronomy.Horizon(t, observer, eq.ra, eq.dec)


            const x = azimuthToX(parameter.azimuth, app.screen.width);
            const y = altitudeToY(parameter.altitude, app.screen.height);

            if (parameter.altitude > 0) {

                points.push({

                    az: x,
                    alt: y

                })
            }

        }

        points.forEach(p => {

            let delta = null

            if (app.screen.width < 500) {
                delta = 0.03 * app.screen.height;
            } else {
                delta = 0.011 * app.screen.width
            }

            point.beginFill(0xffffff)
            point.drawCircle(p.az, p.alt + delta, 1)
            point.endFill()


        })

        point.endFill();

    }
    function SunPosition() {

        time = now_local.toJSDate();
        eq = Astronomy.Equator("Sun", time, observer, true, true);
        parameter = Astronomy.Horizon(time, observer, eq.ra, eq.dec);

        //aktualna pozycja słońca nałozona na wymiar canvas

        const x = azimuthToX(parameter.azimuth, app.screen.width);
        const y = altitudeToY(parameter.altitude, app.screen.height);

        sun.position.set(x, y);

        if (parameter.altitude > 0) {
            app.renderer.background.color = 0x3a86ff;
        }

        if (parameter.altitude < 0) {
            app.renderer.background.color = 0x2751BC;
        }

        if (parameter.altitude < (-6)) {
            app.renderer.background.color = 0x0C1C47;
        }

    }

    //------------------------------------------------------------
    // FUNKCJE DLA TABELI OBLICZEŃ SŁOŃCA NA STRONIE DASHBOARD_SUN
    //------------------------------------------------------------

    function formatNextSunEvent(eventLocal, now_local) {

        if (!eventLocal) {
            return "Nie znaleziono zdarzenia";
        }

        const eventDay = eventLocal.startOf("day");
        const today = now_local.startOf("day");

        const days = Math.round(
            eventDay.diff(today, "days").days
        );

        const time = eventLocal.toFormat("HH:mm:ss");

        if (days === 0) {
            return `<span style="color:green">dziś</span> o ${time}`;
        }

        if (days === 1) {
            return `<span style="color:red">jutro</span> o ${time}`;
        }

        return `<span style="color:red">${eventLocal.toFormat("dd.MM.yyyy")}</span> o ${time}`;
    }

    function searchSunEventOnDay(observer, direction, localDay) {

        const start = localDay.startOf("day");
        const end = start.plus({ days: 1 });

        const durationDays =
            (end.toMillis() - start.toMillis()) / 86400000;

        const result = Astronomy.SearchRiseSet(
            "Sun",
            observer,
            direction,
            start.toJSDate(),
            durationDays
        );

        if (!result?.date) {
            return null;
        }

        const timestamp = result.date.getTime();

        if (
            timestamp < start.toMillis() ||
            timestamp >= end.toMillis()
        ) {
            return null;
        }

        return result;
    }

    
function searchSunEventOnDay(observer, direction, localDay) {

    const start = localDay.startOf("day");
    const end = start.plus({ days: 1 });

    const durationDays =
        (end.toMillis() - start.toMillis()) / 86400000;

    const result = Astronomy.SearchRiseSet(
        "Sun",
        observer,
        direction,
        start.toJSDate(),
        durationDays
    );

    if (!result?.date) return null;

    const timestamp = result.date.getTime();

    if (
        timestamp < start.toMillis() ||
        timestamp >= end.toMillis()
    ) {
        return null;
    }

    return result;
}


// Oblicza długość dnia i nocy w lokalnej dobie
function getDayNightDuration(localDay, observer) {

    const start = localDay.startOf("day");
    const end = start.plus({ days: 1 });

    const startMs = start.toMillis();
    const endMs = end.toMillis();

    const totalMs = endMs - startMs;

    const sunrise = searchSunEventOnDay(
        observer, +1, start
    );

    const sunset = searchSunEventOnDay(
        observer, -1, start
    );

    let dayMs;

    // Wschód i zachód w tej samej dobie
    if (sunrise && sunset) {

        const riseMs = sunrise.date.getTime();
        const setMs = sunset.date.getTime();

        if (riseMs < setMs) {

            // Normalny dzień: wschód, następnie zachód
            dayMs = setMs - riseMs;

        } else {

            // Dzień zaczyna się w świetle,
            // potem zachód i ponowny wschód
            dayMs =
                (setMs - startMs) +
                (endMs - riseMs);
        }

    } else if (sunrise) {

        // Tylko wschód: od wschodu do końca doby
        dayMs = endMs - sunrise.date.getTime();

    } else if (sunset) {

        // Tylko zachód: od początku doby do zachodu
        dayMs = sunset.date.getTime() - startMs;

    } else {

        // Brak obu zdarzeń: dzień lub noc polarna
        const middle = new Date(
            (startMs + endMs) / 2
        );

        const altitude = getSunAltitude(
            middle, observer
        );

        if (!Number.isFinite(altitude)) {
            return { day: null, night: null };
        }

        dayMs = altitude >= -0.833
            ? totalMs
            : 0;
    }

    return {
        day: dayMs,
        night: totalMs - dayMs
    };
}



    function SunTables() {

        const sunState = getSunState(now_local, observer);
        const now = now_local.toJSDate();

        const result = Astronomy.SearchHourAngle("Sun", observer, 0, now, +1);

        // aktualne położenie
        SunALT.innerText = `Wysokość: ${parameter.altitude.toFixed(3)} °`;
        SunAZ.innerText = `Azymut:  ${parameter.azimuth.toFixed(3)} °`;
        SunPhase.innerText = `${sunState}`


        //---------------------------
        //    GÓROWANIE SŁOŃCA
        //---------------------------
        SunALTNoon.innerText = `Wysokość: ${result.hor.altitude.toFixed(3)} °`;

        const noonLocal = DateTime.fromJSDate(result.time.date, { zone: zone });

        if (noonLocal.hasSame(now_local, "day")) {

            SunLocalNoon.innerHTML = `Czas górowania: <span style="color:green">dziś</span> o ${noonLocal.toFormat("HH:mm:ss")}`;

        } else {

            SunLocalNoon.innerHTML = `Czas górowania: <span style="color:red">jutro</span> o ${noonLocal.toFormat("HH:mm:ss")}`;

        }

        const differSunNoon = result.time.date.getTime() - now.getTime();
        const secNoon = Math.floor(differSunNoon / 1000) % 60;
        const minNoon = Math.floor(differSunNoon / (1000 * 60)) % 60;
        const hourNoon = Math.floor(differSunNoon / (1000 * 60 * 60));

        TimeToSunLocalNoon.innerText = `Górowanie za: ${hourNoon}h ${minNoon}m ${secNoon}s `


        //---------------------------
        //      WSCHÓD SŁOŃCA
        //---------------------------


        const SunRiseTime = Astronomy.SearchRiseSet(
            "Sun", observer, +1, now, 370
        );

        const SunRiseLocal = SunRiseTime
            ? DateTime.fromJSDate(SunRiseTime.date, { zone })
            : null;

        SunRise.innerHTML =
            `Czas Wschodu: ${formatNextSunEvent(SunRiseLocal, now_local)}`;

        if (SunRiseTime) {

            const differSunRise =
                SunRiseTime.date.getTime() - now.getTime();

            const secRise = Math.floor(differSunRise / 1000) % 60;
            const minRise = Math.floor(differSunRise / 60000) % 60;
            const hourRise = Math.floor(differSunRise / 3600000);

            TimeToSunRise.innerText =
                `Wschód za: ${hourRise}h ${minRise}m ${secRise}s`;

            const eqSunRise = Astronomy.Equator(
                "Sun", SunRiseTime.date, observer, true, true
            );

            const SunRiseAzimuth = Astronomy.Horizon(
                SunRiseTime.date, observer,
                eqSunRise.ra, eqSunRise.dec
            );

            SunAZRise.innerText =
                `Azymut: ${SunRiseAzimuth.azimuth.toFixed(3)} °`;

        } else {

            TimeToSunRise.innerText = "Brak danych";
            SunAZRise.innerText = "Brak danych";
        }


        //------------------------------------------
        //          ZACHÓD SŁOŃCA
        //------------------------------------------

        // Zachód słońca
        const SunSetTime = Astronomy.SearchRiseSet(
            "Sun", observer, -1, now, 370
        );

        const SunSetLocal = SunSetTime
            ? DateTime.fromJSDate(SunSetTime.date, { zone })
            : null;

        SunSet.innerHTML =
            `Czas Zachodu: ${formatNextSunEvent(SunSetLocal, now_local)}`;

        if (SunSetTime) {

            const differSunSet =
                SunSetTime.date.getTime() - now.getTime();

            const secSet = Math.floor(differSunSet / 1000) % 60;
            const minSet = Math.floor(differSunSet / 60000) % 60;
            const hourSet = Math.floor(differSunSet / 3600000);

            TimeToSunSet.innerText =
                `Zachód za: ${hourSet}h ${minSet}m ${secSet}s`;

            const eqSunSet = Astronomy.Equator(
                "Sun", SunSetTime.date, observer, true, true
            );

            const SunSetAzimuth = Astronomy.Horizon(
                SunSetTime.date, observer,
                eqSunSet.ra, eqSunSet.dec
            );

            SunAZSet.innerText =
                `Azymut: ${SunSetAzimuth.azimuth.toFixed(3)} °`;

        } else {

            TimeToSunSet.innerText = "Brak danych";
            SunAZSet.innerText = "Brak danych";
        }



        //============================
        // TABELA WSCHODÓW I ZACHODÓW
        //============================

        // PÓŁNOC WYBRANEGO LOKALNEGO DNIA
        const today = now_local.startOf("day");

        //============================
        // DZIŚ - WSCHÓD
        //============================

        const SunRiseToday = searchSunEventOnDay(
            observer, +1, today
        );

        if (SunRiseToday) {

            const eqSunRiseToday = Astronomy.Equator(
                "Sun", SunRiseToday.date, observer, true, true
            );

            const SunRiseAzimuthToday = Astronomy.Horizon(
                SunRiseToday.date,
                observer,
                eqSunRiseToday.ra,
                eqSunRiseToday.dec
            );

            SunRiseTimeToday.innerHTML = DateTime.fromJSDate(
                SunRiseToday.date, { zone }
            ).toFormat("HH:mm:ss");

            SunRiseAZToday.innerHTML =
                SunRiseAzimuthToday.azimuth.toFixed(3);

        } else {

            SunRiseTimeToday.innerHTML = "Brak wschodu";
            SunRiseAZToday.innerHTML = "—";

        }

        //============================
        // DZIŚ - ZACHÓD
        //============================

        const SunSetToday = searchSunEventOnDay(
            observer, -1, today
        );

        if (SunSetToday) {

            const eqSunSetToday = Astronomy.Equator(
                "Sun", SunSetToday.date, observer, true, true
            );

            const SunSetAzimuthToday = Astronomy.Horizon(
                SunSetToday.date,
                observer,
                eqSunSetToday.ra,
                eqSunSetToday.dec
            );

            SunSetTimeToday.innerHTML = DateTime.fromJSDate(
                SunSetToday.date, { zone }
            ).toFormat("HH:mm:ss");

            SunSetAZToday.innerHTML =
                SunSetAzimuthToday.azimuth.toFixed(3);

        } else {

            SunSetTimeToday.innerHTML = "Brak zachodu";
            SunSetAZToday.innerHTML = "—";

        }


        //============================
        // WCZORAJ
        //============================

        const yesterday = now_local.startOf("day").minus({ days: 1 });

        // Wschód wczoraj
        const SunRiseYesterday = searchSunEventOnDay(
            observer, +1, yesterday
        );

        if (SunRiseYesterday) {

            const eqSunRiseYesterday = Astronomy.Equator(
                "Sun", SunRiseYesterday.date, observer, true, true
            );

            const SunRiseAzimuthYesterday = Astronomy.Horizon(
                SunRiseYesterday.date,
                observer,
                eqSunRiseYesterday.ra,
                eqSunRiseYesterday.dec
            );

            SunRiseTimeYesterday.innerHTML = DateTime.fromJSDate(
                SunRiseYesterday.date, { zone }
            ).toFormat("HH:mm:ss");

            SunRiseAZYesterday.innerHTML =
                SunRiseAzimuthYesterday.azimuth.toFixed(3);

        } else {

            SunRiseTimeYesterday.innerHTML = "Brak wschodu";
            SunRiseAZYesterday.innerHTML = "—";
        }

        // Zachód wczoraj
        const SunSetYesterday = searchSunEventOnDay(
            observer, -1, yesterday
        );

        if (SunSetYesterday) {

            const eqSunSetYesterday = Astronomy.Equator(
                "Sun", SunSetYesterday.date, observer, true, true
            );

            const SunSetAzimuthYesterday = Astronomy.Horizon(
                SunSetYesterday.date,
                observer,
                eqSunSetYesterday.ra,
                eqSunSetYesterday.dec
            );

            SunSetTimeYesterday.innerHTML = DateTime.fromJSDate(
                SunSetYesterday.date, { zone }
            ).toFormat("HH:mm:ss");

            SunSetAZYesterday.innerHTML =
                SunSetAzimuthYesterday.azimuth.toFixed(3);

        } else {

            SunSetTimeYesterday.innerHTML = "Brak zachodu";
            SunSetAZYesterday.innerHTML = "—";
        }


        //============================
        // JUTRO
        //============================

        const tomorrow = now_local.startOf("day").plus({ days: 1 });

        // Wschód jutro
        const SunRiseTomorrow = searchSunEventOnDay(
            observer, +1, tomorrow
        );

        if (SunRiseTomorrow) {

            const eqSunRiseTomorrow = Astronomy.Equator(
                "Sun", SunRiseTomorrow.date, observer, true, true
            );

            const SunRiseAzimuthTomorrow = Astronomy.Horizon(
                SunRiseTomorrow.date,
                observer,
                eqSunRiseTomorrow.ra,
                eqSunRiseTomorrow.dec
            );

            SunRiseTimeTomorrow.innerHTML = DateTime.fromJSDate(
                SunRiseTomorrow.date, { zone }
            ).toFormat("HH:mm:ss");

            SunRiseAZTomorrow.innerHTML =
                SunRiseAzimuthTomorrow.azimuth.toFixed(3);

        } else {

            SunRiseTimeTomorrow.innerHTML = "Brak wschodu";
            SunRiseAZTomorrow.innerHTML = "—";
        }

        // Zachód jutro
        const SunSetTomorrow = searchSunEventOnDay(
            observer, -1, tomorrow
        );

        if (SunSetTomorrow) {

            const eqSunSetTomorrow = Astronomy.Equator(
                "Sun", SunSetTomorrow.date, observer, true, true
            );

            const SunSetAzimuthTomorrow = Astronomy.Horizon(
                SunSetTomorrow.date,
                observer,
                eqSunSetTomorrow.ra,
                eqSunSetTomorrow.dec
            );

            SunSetTimeTomorrow.innerHTML = DateTime.fromJSDate(
                SunSetTomorrow.date, { zone }
            ).toFormat("HH:mm:ss");

            SunSetAZTomorrow.innerHTML =
                SunSetAzimuthTomorrow.azimuth.toFixed(3);

        } else {

            SunSetTimeTomorrow.innerHTML = "Brak zachodu";
            SunSetAZTomorrow.innerHTML = "—";
        }




        //========================================================
        // TABELA DŁUGOŚCI DNIA I NOCY
        //========================================================

        // Daty lokalne - bez ponownej deklaracji
        // yesterday, today, tomorrow
        // (zadeklarowane wcześniej w SunTables)

        const beforeYesterday = now_local
            .startOf("day")
            .minus({ days: 2 });

        // Obliczenia długości dnia i nocy
        const durationBeforeYesterday = getDayNightDuration(
            beforeYesterday, observer
        );

        const durationYesterday = getDayNightDuration(
            yesterday, observer
        );

        const durationToday = getDayNightDuration(
            today, observer
        );

        const durationTomorrow = getDayNightDuration(
            tomorrow, observer
        );

        // Zachowanie dotychczasowych nazw
        const DayDurationBeforeYesterday =
            durationBeforeYesterday.day;

        const DayDurationYesterday =
            durationYesterday.day;

        const NightDurationYesterday =
            durationYesterday.night;

        const DayDurationToday =
            durationToday.day;

        const NightDurationToday =
            durationToday.night;

        const DayDurationTomorrow =
            durationTomorrow.day;

        const NightDurationTomorrow =
            durationTomorrow.night;


        //========================================================
        // WCZORAJ
        //========================================================

        YesterdayDay.innerHTML =
            DayDurationYesterday !== null
                ? formatMilisec(DayDurationYesterday)
                : "Brak danych";

        YesterdayNight.innerHTML =
            NightDurationYesterday !== null
                ? formatMilisec(NightDurationYesterday)
                : "Brak danych";

        if (
            DayDurationYesterday !== null &&
            DayDurationBeforeYesterday !== null
        ) {

            const increaseYesterday =
                DayDurationYesterday - DayDurationBeforeYesterday;

            YesterdayIncrease.innerHTML =
                `${increaseYesterday >= 0 ? "+" : "−"} ${formatMilisecShort(Math.abs(increaseYesterday))}`;

        } else {
            YesterdayIncrease.innerHTML = "Brak danych";
        }


        //========================================================
        // DZIŚ
        //========================================================

        TodayDay.innerHTML =
            DayDurationToday !== null
                ? formatMilisec(DayDurationToday)
                : "Brak danych";

        TodayNight.innerHTML =
            NightDurationToday !== null
                ? formatMilisec(NightDurationToday)
                : "Brak danych";

        if (
            DayDurationToday !== null &&
            DayDurationYesterday !== null
        ) {

            const increaseToday =
                DayDurationToday - DayDurationYesterday;

            TodayIncrease.innerHTML =
                `${increaseToday >= 0 ? "+" : "−"} ${formatMilisecShort(Math.abs(increaseToday))}`;

        } else {
            TodayIncrease.innerHTML = "Brak danych";
        }


        //========================================================
        // JUTRO
        //========================================================

        TomorrowDay.innerHTML =
            DayDurationTomorrow !== null
                ? formatMilisec(DayDurationTomorrow)
                : "Brak danych";

        TomorrowNight.innerHTML =
            NightDurationTomorrow !== null
                ? formatMilisec(NightDurationTomorrow)
                : "Brak danych";

        if (
            DayDurationTomorrow !== null &&
            DayDurationToday !== null
        ) {

            const increaseTomorrow =
                DayDurationTomorrow - DayDurationToday;

            TomorrowIncrease.innerHTML =
                `${increaseTomorrow >= 0 ? "+" : "−"} ${formatMilisecShort(Math.abs(increaseTomorrow))}`;

        } else {
            TomorrowIncrease.innerHTML = "Brak danych";
        }


        //========================================================
        // NAJDŁUŻSZY I NAJKRÓTSZY DZIEŃ — CACHE
        //========================================================

        const year = now_local.year;

        const recalculate =
            !yearlySunDayCache ||
            yearlySunDayCache.year !== year ||
            yearlySunDayCache.latitude !== latitude ||
            yearlySunDayCache.longitude !== longitude ||
            yearlySunDayCache.elevation !== elevation ||
            yearlySunDayCache.zone !== zone;

        if (recalculate) {

            let longestDay = 0;
            let shortestDay = Infinity;

            let longestDayDate = null;
            let shortestDayDate = null;

            const daysInYear = DateTime.fromObject(
                { year, month: 12, day: 31 },
                { zone }
            ).ordinal;

            const firstDay = DateTime.fromObject(
                { year, month: 1, day: 1 },
                { zone }
            );

            for (let day = 0; day < daysInYear; day++) {

                const date = firstDay.plus({ days: day });

                const duration = getDayNightDuration(
                    date, observer
                );

                if (duration.day === null) continue;

                if (duration.day > longestDay) {
                    longestDay = duration.day;
                    longestDayDate = date;
                }

                if (duration.day < shortestDay) {
                    shortestDay = duration.day;
                    shortestDayDate = date;
                }
            }

            yearlySunDayCache = {
                year,
                latitude,
                longitude,
                elevation,
                zone,
                longestDay,
                shortestDay,
                longestDayDate,
                shortestDayDate
            };
        }


        //========================================================
        // PORÓWNANIE Z DZISIEJSZYM DNIEM
        //========================================================

        const {
            longestDay,
            shortestDay,
            longestDayDate,
            shortestDayDate
        } = yearlySunDayCache;

        if (
            DayDurationToday !== null &&
            longestDayDate &&
            shortestDayDate
        ) {

            const shorterThanLongest =
                longestDay - DayDurationToday;

            const longerThanShortest =
                DayDurationToday - shortestDay;

            TodayShorterThanLongest.innerHTML =
                `Dzisiejszy dzień jest krótszy od najdłuższego o: ${formatMilisec(Math.max(0, shorterThanLongest))}`;

            TodayLongerThanShortest.innerHTML =
                `Dzisiejszy dzień jest dłuższy od najkrótszego o: ${formatMilisec(Math.max(0, longerThanShortest))}`;

        } else {

            TodayShorterThanLongest.innerHTML = "Brak danych";
            TodayLongerThanShortest.innerHTML = "Brak danych";
        }




        //===========================
        //PORY ROKU
        //===========================


        const ActualYear = now_local.year;
        const season = Astronomy.Seasons(ActualYear);
        const seasonNext = Astronomy.Seasons(ActualYear + 1);



        function updateSeason(now, current, next, nextSeasonDate, el) {
            let date, color;

            if (now < current.getTime()) {
                date = current;
                color = 'red';
            } else if (now < nextSeasonDate.getTime()) {
                date = current;
                color = 'green';
            } else {
                date = next;
                color = 'red';
            }

            const localDate = DateTime.fromJSDate(date, { zone });

            el.date.innerHTML = formatDate(localDate.toJSDate());
            el.time.innerHTML = localDate.toFormat("HH:mm:ss");
            el.day.innerHTML = getDayName(localDate.toJSDate());
            el.rest.innerHTML = `<span style="color: ${color};">${formatTimeRest(localDate.toJSDate())}</span>`;
        }


        const seasonsConfig = [
            { // wiosna
                current: season.mar_equinox.date,
                next: seasonNext.mar_equinox.date,
                nextSeason: season.jun_solstice.date,
                el: { date: SpringDate, time: SpringTime, day: SpringDay, rest: SpringRest }
            },
            { // lato
                current: season.jun_solstice.date,
                next: seasonNext.jun_solstice.date,
                nextSeason: season.sep_equinox.date,
                el: { date: SummerDate, time: SummerTime, day: SummerDay, rest: SummerRest }
            },
            { // jesień
                current: season.sep_equinox.date,
                next: seasonNext.sep_equinox.date,
                nextSeason: season.dec_solstice.date,
                el: { date: AutumnDate, time: AutumnTime, day: AutumnDay, rest: AutumnRest }
            },
            { // zima
                current: season.dec_solstice.date,
                next: seasonNext.dec_solstice.date,
                nextSeason: seasonNext.mar_equinox.date,
                el: { date: WinterDate, time: WinterTime, day: WinterDay, rest: WinterRest }
            }
        ];

        seasonsConfig.forEach(s => {
            updateSeason(
                now_local.toMillis(),
                s.current,
                s.next,
                s.nextSeason,
                s.el
            );
        });



    }


    drawSun();
    drawAltitudeGrid();
    drawAzimuthGrid();
    SunPosition();


    setInterval(() => {

        SunPosition();
        SunTables();


        if (Timecheckbox.checked == true) {

            // liczenie daty i czasu lokalnego dla aktualnej strefy czasowej wyliczanej z aktualnych współrzędnych
            now_local = DateTime.now().setZone(zone);

            //wprowadzanie daty i czasu dla lokalnej strefy do strony html
            document.getElementById('year').value = now_local.c.year
            document.getElementById('month').value = now_local.c.month
            document.getElementById('day').value = now_local.c.day
            document.getElementById('hour').value = now_local.c.hour
            document.getElementById('minute').value = now_local.c.minute
            document.getElementById('second').value = now_local.c.second
        }

        if (parameter.altitude >= 0) {
            SunWay();
        } else {
            point.clear();
        }



    }, 1000);

    updateSunPositionCallback = SunPosition;

})();


function azimuthToX(azimuth, width) {
    return (azimuth) / (360) * width;
}

function altitudeToY(altitude, height) {
    return height - ((altitude / 90) * height);
}

function formatMilisec(ms) {

    const s = Math.floor(ms / 1000)
    const h = Math.floor(s / 3600)
    const m = Math.floor((s % 3600) / 60)
    const sec = s % 60;

    return `${h}h ${m}m ${sec}s`;

}

function formatMilisecShort(ms) {

    const s = Math.floor(ms / 1000)
    const h = Math.floor(s / 3600)
    const m = Math.floor((s % 3600) / 60)
    const sec = s % 60;

    return `${m}m ${sec}s`;

}

function formatDate(date) {

    return `${date.getDate()}-${String((date.getMonth() + 1)).padStart(2, "0")}-${date.getFullYear()}`

}

function formatTime(time) {

    return `${time.getHours()}:${String(time.getMinutes()).padStart(2, "0")}:${String(time.getSeconds()).padStart(2, "0")}`

}

function formatTimeRest(targetDate) {
    let now = now_local;
    let target = DateTime.fromJSDate(targetDate, { zone });

    if (target < now) [now, target] = [target, now];

    const diff = target.diff(now, [
        "months",
        "days",
        "hours",
        "minutes",
        "seconds"
    ]).toObject();

    const parts = [];

    if (diff.months) parts.push(`${Math.floor(diff.months)}mc`);
    if (diff.days) parts.push(`${Math.floor(diff.days)}d`);
    if (diff.hours) parts.push(`${Math.floor(diff.hours)}h`);
    if (diff.minutes) parts.push(`${Math.floor(diff.minutes)}m`);
    if (diff.seconds || parts.length === 0) parts.push(`${Math.floor(diff.seconds)}s`);

    return parts.join(" ");
}

function getDayName(date) {
    const d = new Date(date);
    const day = d.toLocaleDateString('pl-PL', { weekday: 'short' });
    return day.charAt(0).toUpperCase() + day.slice(1);
}

function toDMS(value) {
    const absValue = Math.abs(value);

    const degrees = Math.floor(absValue);
    const minutesFull = (absValue - degrees) * 60;
    const minutes = Math.floor(minutesFull);
    const seconds = Math.floor((minutesFull - minutes) * 60);

    return {
        degrees: value < 0 ? -degrees : degrees,
        minutes,
        seconds
    };
}


// otwieranie mapy google po kliknięciu na buttonie
window.openMap = () => {
    window.open("/main/map", "mapWindow", "width=900,height=600");
};

// odbiór współrzędnych z mapy google po kliknięciu
window.addEventListener("message", async (event) => {
    const { lat, lng } = event.data;

    latitude = lat
    longitude = lng

    try {

        // szerokość (latitude)
        document.getElementById("lat_deg").value = (toDMS(latitude)).degrees;
        document.getElementById("lat_min").value = (toDMS(latitude)).minutes;
        document.getElementById("lat_sec").value = (toDMS(latitude)).seconds;

        // długość (longitude)
        document.getElementById("lon_deg").value = (toDMS(longitude)).degrees;
        document.getElementById("lon_min").value = (toDMS(longitude)).minutes;
        document.getElementById("lon_sec").value = (toDMS(longitude)).seconds;

        updateDataLayer();

    } catch (err) {

        console.error("Błąd pobierania strefy czasowej:", err);
    }
});