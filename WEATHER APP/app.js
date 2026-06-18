const input=document.querySelector(".input");
const search=document.querySelector(".search");
const tempreature=document.querySelector(".tempreture");
const desc=document.querySelector(".description");
const humadity_percentage=document.querySelector(".humadity-percentage");
const wind_speed=document.querySelector(".wind-speed-degree");

const image=document.querySelector(".weather-image");

const weatherBody = document.querySelector(".weather-body");
const locationNotFound = document.querySelector(".location-not-found");


const API_KEY="9bda32872acb72b62d846b8b5cb08366";

async function checkWeather(city){

    const URL=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    let weatherData=await fetch(`${URL}`).then(response => response.json());

    if(weatherData.cod ==="404"){
        console.log("error");
        weatherBody.style.display = "none";
        locationNotFound.style.display = "flex";
        return;
    }

    weatherBody.style.display = "block";
    locationNotFound.style.display = "none";

    console.log(weatherData);

    tempreature.innerHTML=`${Math.round(weatherData.main.temp)}<sup>°C</sup>`;
    desc.innerHTML=`${weatherData.weather[0].main}`;

    humadity_percentage.innerHTML=`${weatherData.main.humidity}%`;

    wind_speed.innerHTML=`${weatherData.wind.speed}Km/H`;

    switch(weatherData.weather[0].main){
        case "Clouds":
        image.src = "./Assets/cloud.png";
        break;

    case "Mist":
    case "Haze":
    case "Fog":
    case "Smoke":
        image.src = "./Assets/mist.png";
        break;

    case "Rain":
    case "Drizzle":
        image.src = "./Assets/rain.png";
        break;

    case "Snow":
        image.src = "./Assets/snow.png";
        break;

    case "Clear":
        image.src = "./Assets/clear.png";
        break;

    }


}

search.addEventListener("click",()=>{
    checkWeather(input.value);
    input.value="";
});
