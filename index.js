document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("weather-input");

  const button = document.getElementById("weather-button");
  const location = document.getElementById("weather-location");
  const coords = document.getElementById("weather-coordinates");
  const temperature = document.getElementById("weather-temp");
  const description = document.getElementById("weather-desc");
  const weatherIcon = document.getElementById("weather-icon");
  const wind = document.getElementById("weather-wind");

  button.addEventListener("click", (e) => {
    e.preventDefault();
    const city = input.value.trim();

    if (!city) return alert("Please enter a city name!");

    const API_KEY = "457cb0c2b4bdd96e08a7a99abfdef1ac";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=Imperial&appid=${API_KEY}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.cod !== 200) return alert("City not found");

        console.log(data);
        const weatherData = {
          city: data.name,
          country: data.sys.country,
          temp: data.main.temp,
          desc: data.weather[0].description,
          longitude: data.coord.lon,
          latitude: data.coord.lat,
          wind: data.wind.speed,
          feelsLike: data.main.feels_like,
          icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
        };

        location.innerHTML = `Location: ${weatherData.city}, ${weatherData.country} 🗺️`;
        coords.innerHTML = `Coordinates: (${weatherData.longitude}, ${weatherData.latitude})`;
        temperature.innerHTML = `Temperature: ${weatherData.temp}, Feels Like: ${weatherData.feelsLike}`;
        description.innerHTML = `Description: ${weatherData.desc}`;
        wind.innerHTML = `Wind Speed: ${weatherData.wind}  💨`;
        weatherIcon.src = weatherData.icon;

        input.value = "";
      })
      .catch((error) => {
        alert("error fetching data");
        console.log(error);
      });
  });
});
