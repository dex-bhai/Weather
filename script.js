const apiKey = "c11db092c6be8c7e728795bcfc0cf471";

function getWeather() {
  const city = document.getElementById("city").value.trim();
  const result = document.getElementById("result");

  if (!city) {
    result.innerHTML = "<p>❗ Enter city name</p>";
    return;
  }

  result.innerHTML = "<p>⏳ Loading...</p>";

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {

      if (data.cod == 401) {
        result.innerHTML = "<p>❌ API key inactive</p>";
        return;
      }

      if (data.cod == 404) {
        result.innerHTML = "<p>❌ City not found</p>";
        return;
      }

      const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

      result.innerHTML = `
        <h2>${data.name}</h2>
        <img src="${icon}">
        <p>🌡 ${data.main.temp} °C</p>
        <p>☁ ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind: ${data.wind.speed} m/s</p>
      `;
    })
    .catch(() => {
      result.innerHTML = "<p>⚠ Network error</p>";
    });
}
