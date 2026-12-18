


const searchInput = document.querySelector(".search input");
const searchButton = document.querySelector(".search button");

async function getWeather(city) {
    try {
        if (!city.trim()) {
            alert("Shahar nomini yozing!");
            return;
        }

        searchButton.textContent = "...";

      
        const cityNames = {
            "amerika": "Amerika",
            "fransiya": "Fransiya",
            "koreya": "Koreya",
            "italiya": "Italiya",
            "uzbekiston": "Uzbekiston",
            "germaniya": "Germaniya",
            "nidirlandiya": "Nidirlandiya",
            "partugaliya": "Partugaliya",
            "Argintina": "argintina",
            "kazoqston": "Kazoqston"
        };

        const normalized = city.trim().toLowerCase();
        const cityName = cityNames[normalized] || city.trim();

      
        let latitude, longitude, displayName;

        if (normalized === "toshkent" || normalized === "tashkent") {
            latitude = 41.2995;
            longitude = 69.2401;
            displayName = "Toshkent";
        } else {
            const geoResponse = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=10&language=en&format=json`
            );

            if (!geoResponse.ok) throw new Error("Shahar qidirilmadi");

            const geoData = await geoResponse.json();

            if (!geoData.results?.length) {
                alert("Shahar topilmadi!");
                return;
            }

            const place = geoData.results.find(
                item => item.country_code === "UZ"
            ) || geoData.results[0];

            latitude = place.latitude;
            longitude = place.longitude;
            displayName = place.name;
        }

        
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,cloud_cover,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
        );

        if (!weatherResponse.ok) throw new Error("Ob-havo olinmadi");

        const data = await weatherResponse.json();
        const current = data.current;
        const daily = data.daily;

       
        document.querySelector(".temperature").textContent =
            Math.round(current.temperature_2m) + "°";

        
        document.querySelector(".location h1").textContent =
            displayName;

       
        document.querySelector(".location p").textContent =
            new Date(current.time).toLocaleString("uz-UZ");

       
        const weather = {
            0: "OCHIQ HAVO ☀️",
            1: "ASOSAN OCHIQ ☀️",
            2: "QISMAN BULUTLI 🌤",
            3: "BULUTLI ☁️",
            45: "TUMAN 🌫",
            48: "TUMAN 🌫",
            51: "MAYDA YOMG'IR 🌧",
            53: "YOMG'IR 🌧",
            55: "KUCHLI YOMG'IR 🌧",
            61: "YENGIL YOMG'IR 🌧",
            63: "YOMG'IR 🌧",
            65: "KUCHLI YOMG'IR 🌧",
            71: "QOR ❄️",
            73: "QOR ❄️",
            75: "KUCHLI QOR ❄️",
            80: "YOMG'IR 🌧",
            81: "YOMG'IR 🌧",
            82: "KUCHLI YOMG'IR 🌧",
            95: "MOMAQALDIROQ ⛈"
        };

        document.querySelector(".details h3").textContent =
            weather[current.weather_code] || "OB-HAVO";

     
        document.querySelector(".cloud").textContent =
            current.weather_code === 0 ? "☀️" :
            current.weather_code >= 95 ? "⛈" :
            current.weather_code >= 71 ? "❄️" :
            current.weather_code >= 51 ? "🌧" : "☁️";


        const details = document.querySelectorAll(".detail");

        details[0].children[1].textContent =
            Math.round(daily.temperature_2m_max[0]) + "°";

        details[1].children[1].textContent =
            Math.round(daily.temperature_2m_min[0]) + "°";

        details[2].children[1].textContent =
            current.relative_humidity_2m + "%";

        details[3].children[1].textContent =
            current.cloud_cover + "%";

        details[4].children[1].textContent =
            current.wind_speed_10m + " km/h";

    } catch (error) {
        console.error("XATO:", error);
        alert("Xatolik yuz berdi! Internetni tekshiring.");
    } finally {
        searchButton.textContent = "⌕";
    }
}

// Qidirish
searchButton.addEventListener("click", () => {
    getWeather(searchInput.value);
});


searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        getWeather(searchInput.value);
    }
});


getWeather("Toshkent");
