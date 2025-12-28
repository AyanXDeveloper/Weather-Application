async function getWeather() {
    const searchImg = document.getElementById("searchImg");
    const searchTitle = document.getElementById("searchTitle");
    const searchPara = document.getElementById("searchPara");
    const searchCityDiv = document.getElementById("search-city");
    const infoCard = document.getElementById("info-card");
    const city = document.getElementById("search-input").value;
    const icon = document.getElementById("weather-icon");
    const temperature = document.getElementById("temperature");
    const area = document.getElementById("area");
    const humidityValue = document.getElementById("humidity-value");
    const windValue = document.getElementById("wind-value");

    const APIKey = "37580baf2923980c64aede03699af5c4";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKey}`;
    const response = await fetch(url);
    const data = await response.json();

    console.log(data);

    if (data.cod === "400") {
        Swal.fire({
            icon: "error",
            title: "City name is required",
            text: "Please enter a city name to get the weather information.",
        });
        return;
    }
    if (data.cod === "404") {
        searchImg.src = "./images/message/not-found.png";
        searchTitle.innerText = "City Not Found";
        searchPara.innerText = "Please enter a valid city name to get the weather information.";
        searchCityDiv.style.display = "flex";
        infoCard.style.display = "none";
        return;
        
    } 
    if (data.cod === 200) {
        searchCityDiv.style.display = "none";
        infoCard.style.display = "block";

        if (data.weather[0].main === "Clouds") {
            icon.src = "./images/weather/clouds.svg";
        } 
        else if (data.weather[0].main === "Clear") {
            icon.src = "./images/weather/clear.svg";
        } 
        else if (data.weather[0].main === "Rain") {
            icon.src = "./images/weather/rain.svg";
        } 
        else if (data.weather[0].main === "Drizzle") {
            icon.src = "./images/weather/drizzle.svg";
        } 
        else if (data.weather[0].main === "Snow") {
            icon.src = "./images/weather/snow.svg";
        } 
        else if (data.weather[0].main === "Thunderstorm") {
            icon.src = "./images/weather/thunderstorm.svg";
        } 
        else if (data.weather[0].main === "Haze") {
            icon.src = "./images/weather/atmosphere.svg";
        }

        const tempInCelsius = (data.main.temp - 273.15).toFixed(2);
        temperature.innerText = `${tempInCelsius} °C`;
        area.innerText = `${data.name}, ${data.sys.country}`;
        humidityValue.innerText = `${data.main.humidity} %`;
        windValue.innerText = `${data.wind.speed} km/h`;


    }
    
}

