const error = document.getElementById('error')
const weatherIcon = document.getElementById('weatherIcon')
const locationSpan = document.getElementById('location')
const weatherList = document.getElementById('weather-list')

// Seattle coordinates
const SEATTLE_LAT = 47.6062
const SEATTLE_LONG = -122.3321

// Call our weather API with Seattle coordinates
async function getSeattleWeather() {
  try {
    const resp = await fetch(`/api/weather/${SEATTLE_LAT}/${SEATTLE_LONG}`)
    if (!resp.ok) throw `Fetch /api/weather/${SEATTLE_LAT}/${SEATTLE_LONG} failed with ${resp.statusText}`
    const data = await resp.json()

    weatherIcon.classList.add(`owi-${data.weather[0].icon}`)
    locationSpan.textContent = ` - ${data.name}, WA`
    addWeatherDetails(`The weather currently is: &nbsp; ${data.weather[0].description}`)
    addWeatherDetails(`Current temperature: &nbsp; ${data.main.temp}°C`)
    addWeatherDetails(`Temperature feels like: &nbsp; ${data.main.feels_like}°C`)
    addWeatherDetails(`Cloud cover: &nbsp; ${data.clouds.all}%`)
    addWeatherDetails(`Volume of rain in last hour: &nbsp; ${data.rain ? data.rain['1h'] : 0}mm`)
    addWeatherDetails(`Wind speed: &nbsp; ${(data.wind.speed * 2.24).toFixed(1)} mph`)
  } catch (err) {
    error.classList.add('show')
    if (err.includes('500')) {
      error.textContent = 'Weather API error: Please ensure you have a valid OpenWeather API key configured. Get one at https://openweathermap.org/api'
    } else {
      error.textContent = err
    }
  }
}

function addWeatherDetails(details) {
  const li = document.createElement('li')
  li.innerHTML = details
  weatherList.appendChild(li)
}

// Immediately fetch Seattle weather when page loads
getSeattleWeather()