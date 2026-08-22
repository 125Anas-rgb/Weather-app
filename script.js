"use-strict";

const city = document.querySelector(".city");
const temp = document.querySelector(".temp");
const feels = document.querySelector(".feels");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const img = document.querySelector(".weather");

const main = document.querySelector(".main");
const search = document.querySelector(".search");

const searchInput = document.querySelector(".search-area");
const searchBtn = document.querySelector(".search-btn");

const apiKey = "a8fa3f34cfc01e74ea0dece4fd3842e5";

const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function weather(cityN) {
  const response = await fetch(apiUrl + cityN + `&appid=${apiKey}`);
  let data = await response.json();

  if (response.status === 404 || response.status === 400) {
    const msg = document.createElement("div");
    msg.classList.add("new");
    msg.innerHTML = "Enter valid City";
    search.append(msg);
    setTimeout(() => {
      if (msg) {
        msg.remove();
      }
    }, 3000);
  } else {
    city.innerHTML = data.name;
    temp.innerHTML = Math.round(data.main.temp) + "°C";
    feels.innerHTML = Math.round(data.main.feels_like) + "°C";
    humidity.innerHTML = data.main.humidity + "%";
    wind.innerHTML = data.wind.speed + "km/h";

    searchInput.value = "";

    if (
      data.weather[0].main === "Clouds" &&
      data.weather[0].description === "few clouds"
    ) {
      img.src = "sun_clouds.png";
    } else if (
      data.weather[0].main === "Clouds" &&
      data.weather[0].description === "overcast clouds"
    ) {
      img.src = "cloudy.png";
    } else if (data.weather[0].main === "Clear") {
      img.src = "sunny.png";
    } else if (data.weather[0].main === "Rain") {
      img.src = "rain.png";
    } else if (data.weather[0].main === "Snow") {
      img.src = "snow.png";
    } else {
      img.src = "foggy.png";
    }
  }
  console.log(data);
}

searchBtn.addEventListener("click", function () {
  weather(searchInput.value);
});
