async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("الرجاء كتابة اسم المدينة");
        return;
    }

    try {
        document.getElementById("description").textContent = "جاري البحث...";

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=ar&format=json`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            alert("لم يتم العثور على المدينة");
            return;
        }

        const location = geoData.results[0];

        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`
        );

        const data = await response.json();
        const current = data.current;

        document.getElementById("cityName").textContent =
            location.name + (location.country ? " - " + location.country : "");

        document.getElementById("temperature").textContent =
            current.temperature_2m + "°C";

        document.getElementById("humidity").textContent =
            current.relative_humidity_2m + "%";

        document.getElementById("wind").textContent =
            current.wind_speed_10m + " km/h";

        const weather = getWeatherDescription(current.weather_code);

        document.getElementById("description").textContent = weather.text;
        document.getElementById("weatherIcon").textContent =
            weather.icon;

    } catch (error) {
        alert("حدث خطأ، تأكد من اتصال الإنترنت وحاول مرة أخرى");
        console.error(error);
    }
}

function getWeatherDescription(code) {
    if (code === 0) return { text: "سماء صافية", icon: "☀️" };
    if (code <= 2) return { text: "غائم جزئياً", icon: "🌤️" };
    if (code === 3) return { text: "غائم", icon: "☁️" };
    if (code <= 48) return { text: "ضباب", icon: "🌫️" };
    if (code <= 57) return { text: "رذاذ", icon: "🌦️" };
    if (code <= 67) return { text: "أمطار", icon: "🌧️" };
    if (code <= 77) return { text: "ثلوج", icon: "❄️" };
    if (code <= 82) return { text: "زخات مطر", icon: "🌧️" };
    if (code <= 86) return { text: "زخات ثلج", icon: "🌨️" };
    if (code <= 99) return { text: "عواصف رعدية", icon: "⛈️" };

    return { text: "حالة غير معروفة", icon: "🌡️" };
}