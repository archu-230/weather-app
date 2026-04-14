const apiKey = "9b01964b97f58eb921572c743df98c2b"; // replace with your OpenWeatherMap API key

function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = "⚠️ Please enter a city name";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                result.innerHTML = "❌ City not found";
                return;
            }
//particular value
            result.innerHTML = `
                <h3>${data.name}, ${data.sys.country}</h3> 
                🌡️ Temperature: ${data.main.temp}°C <br>
                🌥️ Weather: ${data.weather[0].description} <br>
                💧 Humidity: ${data.main.humidity}% <br>
                💨 Wind: ${data.wind.speed} m/s
            `;
        })
        .catch(() => {
            result.innerHTML = "⚠️ Error fetching data";
        });
}
