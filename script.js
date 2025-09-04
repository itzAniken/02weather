document.addEventListener('DOMContentLoaded' , () => {
    const cityInput = document.getElementById('city-input');
    const fetchButton = document.getElementById('fetch-btn');
    const weatherInfo = document.getElementById('weather-info');
    const cityName = document.getElementById('city-name');
    const temperature = document.getElementById('temperature');
    const description = document.getElementById('description');
    const errorMessage = document.getElementById('error-message');

    const API_KEY = "d837448b3e36494629ecdc72d4e31e11"; // environment variable

    fetchButton.addEventListener('click' , async () =>{
        const city = cityInput.value.trim();
        if(!city) return;

        // it may show an error as server is on the another continent

        try {
          const weatherData =  await fetchWeatherData(city);
          displayWeatherData(weatherData);
        } catch (error) {
            showError();
        }
    })

    async function fetchWeatherData(city){
         const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

         const response = await fetch(url);
         if(!response.ok){
            throw new Error("city not found");
         }
         const data = await response.json();
         return data;
    }

    function displayWeatherData(weatherData){
        const {name , main , weather} = weatherData;

        cityName.textContent = name;
        temperature.textContent = `Temperature : ${main.temp} °C`;
        description.textContent = `Weather : ${weather[0].description}`;


        // unlock the display
        weatherInfo.classList.remove('hidden');
        errorMessage.classList.add('hidden');

    }

    function showError(){
    weatherInfo.classList.add('hidden');   // hide weather info
    errorMessage.classList.remove('hidden'); // show error message
}



});