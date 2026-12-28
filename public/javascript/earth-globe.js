import * as maplibregl from
    "https://unpkg.com/maplibre-gl@6.15.0/dist/maplibre-gl.mjs";

import { now_local } from "../javascript/dashboard_sun.js";




"use strict";

// ============================================================
// 1. KONFIGURACJA GLOBU
// ============================================================

const earthMap = new maplibregl.Map({
    container: "earth-globe",
    style: "https://tiles.openfreemap.org/styles/liberty",

    projection: {
        type: "globe"
    },

    center: [19.1451, 51.9194],
    zoom: 1,

    canvasContextAttributes: {
        antialias: true
    }
});


// ============================================================
// POPUP — WSPÓŁRZĘDNE KLIKNIĘTEGO MIEJSCA
// ============================================================

const locationPopup = new maplibregl.Popup({
    closeButton: true,
    closeOnClick: true,
    offset: 15,
    maxWidth: "260px"
});



earthMap.on("click", (event) => {

    const { lng, lat } = event.lngLat;

    const longitude =
        ((lng + 180) % 360 + 360) % 360 - 180;

    const latitude = lat;

    window.dispatchEvent(new CustomEvent("globeCoordinatesChanged", {
        detail: { latitude, longitude }
    }));

    locationPopup
        .setLngLat([longitude, latitude])

});


window.addEventListener("astronomyUpdated", (event) => {

    const data = event.detail;

    const popupHTML = `
        <div class="earth-popup">

            <div class="earth-popup-row">
                <span></span>
                <strong>${data.SunPhase}</strong>
            </div>

            <div class="earth-popup-row">
                <span>Szerokość:</span>
                <strong>${toDMS(data.latitude)}</strong>
            </div>

            <div class="earth-popup-row">
                <span>Długość:</span>
                <strong>${toDMS(data.longitude)}</strong>
            </div>


            <div class="earth-popup-row">
                <span>Wysokość Słońca:</span>
                <strong>${Number(data.altitude).toFixed(2)}°</strong>
            </div>

                        <div class="earth-popup-row">
                <span>Azymut:</span>
                <strong>${Number(data.azimuth).toFixed(2)}°</strong>
            </div>

            <div class="earth-popup-row">
                <span>Czas lokalny:</span>
                <strong>${now_local.toFormat("HH:mm:ss")}</strong>
            </div>

            <div class="earth-popup-row">
                <span>Data lokalna:</span>
                <strong>${now_local.toFormat("dd.MM.yyyy")}</strong>
            </div>



            <div class="earth-popup-row">
                <span>Wschód:</span>
                <strong>${data.sunrise ?? "Brak"}</strong>
            </div>

            <div class="earth-popup-row">
                <span>Zachód:</span>
                <strong>${data.sunset ?? "Brak"}</strong>
            </div>

        </div>
    `;

    locationPopup
        .setHTML(popupHTML)
        .addTo(earthMap);

});

earthMap.addControl(
    new maplibregl.NavigationControl({
        showCompass: true,
        showZoom: true
    }),
    "top-right"
);

earthMap.addControl(
    new maplibregl.GeolocateControl({
        positionOptions: {
            enableHighAccuracy: true
        },
        trackUserLocation: true
    })
);


earthMap.addControl(
    new maplibregl.FullscreenControl({
        container: document.getElementById("earth-globe")
    }),
    "top-right"
);

earthMap.on("error", event => {
    console.error("Błąd globu:", event.error);
});

window.earthMap = earthMap;


function toDMS(value) {
    const sign = value < 0 ? "-" : "";

    const absolute = Math.abs(value);

    let degrees = Math.floor(absolute);
    let minutes = Math.floor((absolute - degrees) * 60);
    let seconds = ((absolute - degrees) * 60 - minutes) * 60;

    // Zaokrąglenie sekund do dwóch miejsc.
    seconds = Math.round(seconds * 100) / 100;

    // Obsługa zaokrąglenia 59.999... do 60 sekund.
    if (seconds >= 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes >= 60) {
        minutes = 0;
        degrees++;
    }

    return `${sign}${degrees}° ${String(minutes).padStart(2, "0")}′ ${seconds.toFixed(2).padStart(5, "0")}″`;
}



// ============================================================
// 2. POZYCJA SŁOŃCA — ASTRONOMY ENGINE
// ============================================================

function getSubsolarPoint(now_local) {
    const sunVector = Astronomy.GeoVector(
        Astronomy.Body.Sun,
        now_local.toJSDate(),
        true
    );

    const EARTH_RADIUS_KM = 6378.137;
    const earthRadiusAU =
        EARTH_RADIUS_KM / Astronomy.KM_PER_AU;

    const length = Math.hypot(
        sunVector.x,
        sunVector.y,
        sunVector.z
    );

    const scale = earthRadiusAU / length;

    const surfaceVector = new Astronomy.Vector(
        sunVector.x * scale,
        sunVector.y * scale,
        sunVector.z * scale,
        sunVector.t
    );

    const point = Astronomy.VectorObserver(
        surfaceVector,
        false
    );

    const longitude =
        ((point.longitude + 180) % 360 + 360) % 360 - 180;

    return {
        latitude: point.latitude,
        longitude,
        // time: date.toISOString()
    };
}


// ============================================================
// 3. ZMIENNE SŁOŃCA DLA SHADERA
// ============================================================

let sunPosition = getSubsolarPoint(now_local);

function updateSunPosition() {
    sunPosition = getSubsolarPoint(now_local);

    document.getElementById("subsolar_latitude").innerHTML = "Szerokość: "+ toDMS(sunPosition.latitude)
    document.getElementById("subsolar_longitude").innerHTML = "Długość: "+ toDMS(sunPosition.longitude)

    if (earthMap.getLayer("night-shadow")) {
        earthMap.triggerRepaint();
    }

    updateSunMarker();
}


// ============================================================
// 4. IKONA SŁOŃCA
// ============================================================

function createSunIcon(size = 64) {
    const canvas = document.createElement("canvas");

    canvas.width = size;
    canvas.height = size;

    const ctx = canvas.getContext("2d");
    const center = size / 2;

    const gradient = ctx.createRadialGradient(
        center, center, size * 0.12,
        center, center, size * 0.48
    );

    gradient.addColorStop(0, "rgba(255,255,100,1)");
    gradient.addColorStop(0.4, "rgba(255,170,0,0.7)");
    gradient.addColorStop(1, "rgba(255,100,0,0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);

    ctx.beginPath();
    ctx.arc(center, center, size * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = "#FFD83D";
    ctx.fill();

    ctx.lineWidth = 2;
    ctx.strokeStyle = "#FF9F00";
    ctx.stroke();

    return ctx.getImageData(0, 0, size, size);
}

function addSunLayer() {
    if (earthMap.hasImage("sun-icon")) return;

    earthMap.addImage("sun-icon", createSunIcon());

    earthMap.addSource("sun-position", {
        type: "geojson",

        data: {
            type: "Feature",
            geometry: {
                type: "Point",
                coordinates: [
                    sunPosition.longitude,
                    sunPosition.latitude
                ]
            },
            properties: {}
        }
    });

    earthMap.addLayer({
        id: "sun-layer",
        type: "symbol",
        source: "sun-position",

        layout: {
            "icon-image": "sun-icon",
            "icon-size": 0.7,
            "icon-allow-overlap": true,
            "icon-ignore-placement": true
        }
    });
}

function updateSunMarker() {
    const source = earthMap.getSource("sun-position");

    if (!source) return;

    source.setData({
        type: "Feature",

        geometry: {
            type: "Point",
            coordinates: [
                sunPosition.longitude,
                sunPosition.latitude
            ]
        },

        properties: {}
    });
}


// ============================================================
// 5. SHADER GLSL — CIEŃ NOCY Z OBSŁUGĄ BIEGUNÓW
//    MapLibre GL JS 6.15.0
// ============================================================

const nightShadowLayer = {
    id: "night-shadow",
    type: "custom",
    renderingMode: "2d",

    shaderMap: new Map(),
    meshMap: new Map(),

    map: null,

    // Każdy kafelek ma współrzędne lokalne 0..8192.
    EXTENT: 8192,

    // Cztery kafelki na poziomie zoom 1.
    // Razem pokrywają cały glob.
    tiles: [
        { x: 0, y: 0, z: 1 },
        { x: 1, y: 0, z: 1 },
        { x: 0, y: 1, z: 1 },
        { x: 1, y: 1, z: 1 }
    ],

    onAdd(map, gl) {
        this.map = map;
    },

    // --------------------------------------------------------
    // Tworzenie geometrii kafelka
    // --------------------------------------------------------


    getTileMesh(gl, tile) {

        const granularity = 64;

        const north = tile.y === 0;
        const south = tile.y === (1 << tile.z) - 1;

        const key = `${granularity}_${north}_${south}`;

        if (this.meshMap.has(key)) {
            return this.meshMap.get(key);
        }

        const meshData = maplibregl.createTileMesh({
            granularity,
            generateBorders: false,
            extendToNorthPole: north,
            extendToSouthPole: south
        }, "16bit");

        // createTileMesh zwraca ArrayBuffer.
        // Wierzchołki: pary współrzędnych 16-bitowych.
        // Indeksy: liczby całkowite bez znaku, 16-bitowe.

        const vertices = new Int16Array(meshData.vertices);
        const indices = new Uint16Array(meshData.indices);



        const vertexBuffer = gl.createBuffer();

        gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
        gl.bufferData(
            gl.ARRAY_BUFFER,
            vertices,
            gl.STATIC_DRAW
        );

        const indexBuffer = gl.createBuffer();

        gl.bindBuffer(
            gl.ELEMENT_ARRAY_BUFFER,
            indexBuffer
        );

        gl.bufferData(
            gl.ELEMENT_ARRAY_BUFFER,
            indices,
            gl.STATIC_DRAW
        );

        const mesh = {
            vertexBuffer,
            indexBuffer,
            indexCount: indices.length
        };

        this.meshMap.set(key, mesh);

        return mesh;
    },


    // --------------------------------------------------------
    // Kompilacja programu GLSL
    // --------------------------------------------------------

    getShader(gl, shaderData) {

        const key = shaderData.variantName;

        if (this.shaderMap.has(key)) {
            return this.shaderMap.get(key);
        }

        // ----------------------------------------------------
        // VERTEX SHADER
        // ----------------------------------------------------

        const vertexSource = `#version 300 es

${shaderData.vertexShaderPrelude}
${shaderData.define}

in vec2 a_pos;

uniform vec3 u_tile_info;

out highp vec2 v_world;

void main() {

    // Pozycja lokalna wewnątrz kafelka.
    vec2 local = a_pos / 8192.0;

    // Pozycja globalna w układzie Mercatora.
    float tileScale = exp2(u_tile_info.z);

    v_world = (
        u_tile_info.xy + local
    ) / tileScale;

    // Projekcję globu wykonuje MapLibre.
    // Uwzględnia także geometrię biegunów.
    gl_Position = projectTile(a_pos);
}
`;

        // ----------------------------------------------------
        // FRAGMENT SHADER
        // ----------------------------------------------------


        const fragmentSource = `#version 300 es

precision highp float;

in highp vec2 v_world;

uniform float u_sun_lat;
uniform float u_sun_lon;
uniform float u_shadow_strength;

out vec4 fragColor;

const float PI = 3.14159265358979323846;

// Wygładzenie granicy strefy zmierzchu.
// Wartość wyrażona w stopniach.
const float SOFTNESS = 0.35;

void main() {

    // =====================================================
    // 1. WSPÓŁRZĘDNE GEOGRAFICZNE
    // =====================================================

    float lon = v_world.x * 2.0 * PI - PI;

    float y = clamp(v_world.y, 0.0, 1.0);

    float lat = atan(
        sinh(PI * (1.0 - 2.0 * y))
    );

    // Obsługa geometrii biegunów.
    if (v_world.y < 0.0) {
        lat = PI * 0.5;
    }

    if (v_world.y > 1.0) {
        lat = -PI * 0.5;
    }

    // =====================================================
    // 2. WEKTOR NORMALNY POWIERZCHNI ZIEMI
    // =====================================================

    vec3 N = vec3(
        cos(lat) * cos(lon),
        cos(lat) * sin(lon),
        sin(lat)
    );

    // =====================================================
    // 3. WEKTOR KIERUNKU SŁOŃCA
    // =====================================================

    float sunLat = radians(u_sun_lat);
    float sunLon = radians(u_sun_lon);

    vec3 S = vec3(
        cos(sunLat) * cos(sunLon),
        cos(sunLat) * sin(sunLon),
        sin(sunLat)
    );

    // =====================================================
    // 4. WYSOKOŚĆ SŁOŃCA NAD HORYZONTEM
    // =====================================================

    // Iloczyn skalarny jest sinusem wysokości Słońca.
    float sinAltitude = clamp(dot(N, S), -1.0, 1.0);

    // Wysokość Słońca w stopniach: -90 do +90.
    float altitude = degrees(asin(sinAltitude));

// =====================================================
// 5. STREFY ZMIERZCHU
// =====================================================

// Granica dnia i zmierzchu cywilnego: 0°
float civil = 1.0 - smoothstep(
    -SOFTNESS,
     SOFTNESS,
     altitude
);

// Granica zmierzchu cywilnego i astronomicznego: -6°
float astronomical = 1.0 - smoothstep(
    -6.0 - SOFTNESS,
    -6.0 + SOFTNESS,
     altitude
);

// Granica zmierzchu astronomicznego i nocy: -18°
float night = 1.0 - smoothstep(
    -18.0 - SOFTNESS,
    -18.0 + SOFTNESS,
     altitude
);

// =====================================================
// 6. INTENSYWNOŚĆ ZACIEMNIENIA
// =====================================================

// Docelowe zaciemnienie poszczególnych stref
float CIVIL_DARKNESS = 0.50;         // 25%
float ASTRONOMICAL_DARKNESS = 0.60;  // 50%
float NIGHT_DARKNESS = 0.70;         // 80%

float darkness =
      civil * CIVIL_DARKNESS
    + astronomical * (ASTRONOMICAL_DARKNESS - CIVIL_DARKNESS)
    + night * (NIGHT_DARKNESS - ASTRONOMICAL_DARKNESS);

float alpha = clamp(darkness, 0.0, 1.0);


    // =====================================================
    // 7. KOŃCOWY KOLOR CIENIA
    // =====================================================

    fragColor = vec4(
        0.0,
        0.0,
        0.0,
        alpha
    );
}
`;


        // ----------------------------------------------------
        // Kompilacja
        // ----------------------------------------------------

        function compileShader(type, source) {

            const shader = gl.createShader(type);

            gl.shaderSource(shader, source);
            gl.compileShader(shader);

            if (!gl.getShaderParameter(
                shader,
                gl.COMPILE_STATUS
            )) {
                const error = gl.getShaderInfoLog(shader);
                gl.deleteShader(shader);

                throw new Error(
                    "Błąd kompilacji GLSL: " + error
                );
            }

            return shader;
        }

        const vertexShader = compileShader(
            gl.VERTEX_SHADER,
            vertexSource
        );

        const fragmentShader = compileShader(
            gl.FRAGMENT_SHADER,
            fragmentSource
        );

        const program = gl.createProgram();

        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);

        gl.linkProgram(program);

        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);

        if (!gl.getProgramParameter(
            program,
            gl.LINK_STATUS
        )) {
            const error = gl.getProgramInfoLog(program);
            gl.deleteProgram(program);

            throw new Error(
                "Błąd linkowania GLSL: " + error
            );
        }

        const uniform = name =>
            gl.getUniformLocation(program, name);

        const shader = {
            program,

            aPos: gl.getAttribLocation(program, "a_pos"),

            tileInfo: uniform("u_tile_info"),

            sunLat: uniform("u_sun_lat"),
            sunLon: uniform("u_sun_lon"),
            shadowStrength: uniform("u_shadow_strength"),

            projectionMatrix: uniform("u_projection_matrix"),
            fallbackMatrix: uniform("u_projection_fallback_matrix"),
            tileCoords: uniform("u_projection_tile_mercator_coords"),
            clippingPlane: uniform("u_projection_clipping_plane"),
            transition: uniform("u_projection_transition")
        };

        this.shaderMap.set(key, shader);

        return shader;
    },

    // --------------------------------------------------------
    // Renderowanie
    // --------------------------------------------------------

    render(gl, args) {



        const shader = this.getShader(
            gl,
            args.shaderData
        );

        // Zachowaj ustawienia WebGL, aby nie zakłócić
        // kolejnych warstw MapLibre.
        const oldDepth = gl.isEnabled(gl.DEPTH_TEST);
        const oldStencil = gl.isEnabled(gl.STENCIL_TEST);
        const oldCull = gl.isEnabled(gl.CULL_FACE);
        const oldBlend = gl.isEnabled(gl.BLEND);

        const oldBlendSrcRGB = gl.getParameter(gl.BLEND_SRC_RGB);
        const oldBlendDstRGB = gl.getParameter(gl.BLEND_DST_RGB);
        const oldBlendSrcAlpha = gl.getParameter(gl.BLEND_SRC_ALPHA);
        const oldBlendDstAlpha = gl.getParameter(gl.BLEND_DST_ALPHA);

        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.STENCIL_TEST);
        gl.disable(gl.CULL_FACE);

        gl.enable(gl.BLEND);
        gl.blendFunc(
            gl.SRC_ALPHA,
            gl.ONE_MINUS_SRC_ALPHA
        );

        gl.useProgram(shader.program);

        // Pozycja Słońca.
        gl.uniform1f(
            shader.sunLat,
            sunPosition.latitude
        );

        gl.uniform1f(
            shader.sunLon,
            sunPosition.longitude
        );

        gl.uniform1f(
            shader.shadowStrength,
            0.58
        );

        // ---------------------------------------------
        // Renderowanie każdego kafelka
        // ---------------------------------------------

        for (const tile of this.tiles) {

            const tileID = {
                wrap: 0,
                canonical: {
                    x: tile.x,
                    y: tile.y,
                    z: tile.z
                }
            };

            // Macierze projekcji dla konkretnego kafelka.
            const data = args.getProjectionData({
                tileID,
                applyGlobeMatrix: true
            });

            gl.uniformMatrix4fv(
                shader.projectionMatrix,
                false,
                data.mainMatrix
            );

            gl.uniformMatrix4fv(
                shader.fallbackMatrix,
                false,
                data.fallbackMatrix
            );

            gl.uniform4fv(
                shader.tileCoords,
                data.tileMercatorCoords
            );

            gl.uniform4fv(
                shader.clippingPlane,
                data.clippingPlane
            );

            gl.uniform1f(
                shader.transition,
                data.projectionTransition
            );

            gl.uniform3f(
                shader.tileInfo,
                tile.x,
                tile.y,
                tile.z
            );

            const mesh = this.getTileMesh(gl, tile);

            gl.bindBuffer(
                gl.ARRAY_BUFFER,
                mesh.vertexBuffer
            );

            gl.enableVertexAttribArray(shader.aPos);

            // createTileMesh zwraca pozycje jako SHORT,
            // a nie FLOAT.
            gl.vertexAttribPointer(
                shader.aPos,
                2,
                gl.SHORT,
                false,
                0,
                0
            );

            gl.bindBuffer(
                gl.ELEMENT_ARRAY_BUFFER,
                mesh.indexBuffer
            );

            gl.drawElements(
                gl.TRIANGLES,
                mesh.indexCount,
                gl.UNSIGNED_SHORT,
                0
            );
        }

        gl.disableVertexAttribArray(shader.aPos);

        gl.bindBuffer(gl.ARRAY_BUFFER, null);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null);

        // Przywrócenie poprzedniego stanu.
        const restore = (cap, enabled) => {
            if (enabled) gl.enable(cap);
            else gl.disable(cap);
        };

        restore(gl.DEPTH_TEST, oldDepth);
        restore(gl.STENCIL_TEST, oldStencil);
        restore(gl.CULL_FACE, oldCull);
        restore(gl.BLEND, oldBlend);

        gl.blendFuncSeparate(
            oldBlendSrcRGB,
            oldBlendDstRGB,
            oldBlendSrcAlpha,
            oldBlendDstAlpha
        );
    },

    // --------------------------------------------------------
    // Usuwanie zasobów WebGL
    // --------------------------------------------------------

    onRemove(map, gl) {

        for (const mesh of this.meshMap.values()) {
            gl.deleteBuffer(mesh.vertexBuffer);
            gl.deleteBuffer(mesh.indexBuffer);
        }

        this.meshMap.clear();

        for (const shader of this.shaderMap.values()) {
            gl.deleteProgram(shader.program);
        }

        this.shaderMap.clear();

        this.map = null;
    }
};


// ============================================================
// 6. DODANIE WARSTWY CIENIA I ZNACZNIKA SŁOŃCA
// ============================================================

function addNightShadowLayer() {
    if (!earthMap.getLayer("night-shadow")) {
        const layers = earthMap.getStyle().layers || [];

        // Cień umieszczamy przed liniami i etykietami,
        // żeby pozostały widoczne nad przyciemnioną mapą.
        const firstLineOrSymbol = layers.find(layer =>
            layer.type === "line" ||
            layer.type === "symbol"
        );

        earthMap.addLayer(
            nightShadowLayer,
            firstLineOrSymbol?.id
        );
    }

    addSunLayer();

    earthMap.triggerRepaint();
}


// ============================================================
// 7. INICJALIZACJA
// ============================================================

earthMap.on("style.load", () => {
    earthMap.setProjection({
        type: "globe"
    });

    addNightShadowLayer();
});


// ============================================================
// 8. AKTUALIZACJA
// ============================================================

updateSunPosition();

setInterval(() => {
    updateSunPosition();
}, 1000);
