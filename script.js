// Animated Background
VANTA.CLOUDS({
  el: "#vanta-bg",
  mouseControls: false,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00
});

// Weather API 
const input = document.getElementById('city-input');
const weatherResult = document.getElementById('weather-result');
const button = document.getElementById('btn');
const temp = document.getElementById('temp');
const cityName = document.getElementById('city-name');
const img = document.getElementById('img');
const key = '85f2614918d069e9c6ce5a3fdcc7ece2';

button.addEventListener('click',async ()=> {
    // const city = input.value;
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${input.value},TN&units=metric&appid=${key}`;
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        if (data.cod !== 200) {
          console.log('city isnt exist');
          return;
        }
        temp.textContent = `${(data.main.temp).toFixed(0)}°`;
        const icons = await data.weather[0].icon;
        console.log(icons)
        img.src=`https://openweathermap.org/img/wn/${icons}.png`;
        cityName.textContent = `${data.name} City`;
        return ;
    }catch (error){
        console.error(error);
    }
    weatherResult.innerHTML ='';
})
