async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const apiKey = "7b8f237bd0238fafbcc36f1af87b5e08";

    if (!city) return;

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            alert("City not found!");
            return;
        }

        document.getElementById("cityName").textContent = data.name;

        document.getElementById("temp").textContent =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("desc").textContent =
            data.weather[0].description;

        document.getElementById("humidity").textContent =
            data.main.humidity + "%";

        document.getElementById("wind").textContent =
            data.wind.speed + " m/s";

        // 🌦️ CHANGE ICON BASED ON WEATHER
        const condition = data.weather[0].main.toLowerCase();
        let icon = "cloud";

        if (condition.includes("rain")) icon = "rainy";
        else if (condition.includes("cloud")) icon = "cloud";
        else if (condition.includes("clear")) icon = "sunny";
        else if (condition.includes("snow")) icon = "ac_unit";
        else if (condition.includes("storm")) icon = "thunderstorm";

        document.getElementById("weatherIcon").textContent = icon;

        document.getElementById("weatherCard").classList.remove("hidden");

    } catch (error) {
        alert("Error fetching weather data");
    }
}