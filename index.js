let btnTheme = document.getElementById("theme");
let container = document.querySelector(".container");
let themeStatus = false;

btnTheme.addEventListener('click', () => {
    themeStatus = !themeStatus;
    if (themeStatus === true) {
        container.classList.add('dark-mode');
        btnTheme.textContent = "🌞 Light";
    } else {
        container.classList.remove('dark-mode');
        btnTheme.textContent = "🌙 Dark";
    }
});

let searchBtn = document.querySelector(".search-btn");

searchBtn.addEventListener('click', () => {
    let searchInput = document.querySelector(".search-input");
    let uploadCityName = document.getElementById("countryTxt");
    let searchArea = searchInput.value;
    let url = fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${searchArea}&count=1&language=en&format=json`);
    let data = url.then(res => res.json());

    data.then(items => {
        let cityName = items.results[0].name;
        let countryName = items.results[0].country;
        let latitude = items.results[0].latitude;
        let longitude = items.results[0].longitude;

        uploadCityName.innerText = `${cityName}, ${countryName}`;
        localStorage.setItem('cityLatitude', latitude);
        localStorage.setItem('cityLongitude', longitude);
    }).catch(err => console.log(err));

    let receiveLatitude = Number(localStorage.getItem('cityLatitude'));
    let receiveLongitude = Number(localStorage.getItem('cityLongitude'));

    let newUrl = fetch(`https://api.open-meteo.com/v1/forecast?latitude=${receiveLatitude}&longitude=${receiveLongitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`);
    let newData = newUrl.then(res => res.json());

    newData.then(items => {
        let degree = document.getElementById("degree");
        let feelTemp = document.getElementById("feel-temp");
        let humidityGround = document.getElementById("humidityGround");
        let windSpeed = document.getElementById("windSpeed");
        let weatherCode = document.getElementById("weatherCode");
        let time = document.getElementById("time");
        let icon = document.getElementById("icon");
        let currectTime = items.current.time;
        let temp = items.current.temperature_2m;
        let humiditySource = items.current.relative_humidity_2m;
        let feel = items.current.apparent_temperature;
        let wind = items.current.wind_speed_10m;
        let weather = items.current.weather_code;
        let today = new Date();
        let day = today.getDay();
        degree.innerText = `${temp}°C`;
        feelTemp.innerText = `${feel}°C`;
        humidityGround.innerText = `${humiditySource}%`;
        windSpeed.innerText = `${wind}km/h`;
        if(day === 1) {
            time.innerText = `Sunday ${currectTime}`;
        } else if(day === 2) {
            time.innerText = `Monday ${currectTime}`;
        } else if(day === 3) {
            time.innerText = `Tuesday ${currectTime}`;
        } else if(day === 4) {
            time.innerText = `Wednesday ${currectTime}`;
        } else if(day === 5) {
            time.innerText = `Friday ${currectTime}`;
        } else if(day === 6) {
            time.innerText = `Saturday ${currectTime}`;
        }

        if (weather === 0) {
            weatherCode.innerText = "Clear Sky";
            icon.innerText = "☀️";
        } else if (weather <= 65) {
            weatherCode.innerText = "Rain";
            icon.innerText = "🌧️";
        } else if (weather <= 3) {
            weatherCode.innerText = "Party Cloudy";
            icon.innerText = "⛅";
        } else {
            weatherCode.innerText = "No Predict";
            icon.innerText = "❓";
        }

    }).catch(err => console.log(err));
});