
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

export async function fetchWeather(city) {

  if (!API_KEY) {
    throw new Error('API key is missing. Check your .env file.')
  }

  const response = await fetch(
    `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  )

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`)
  }

  const data = await response.json()

  return {
    city: data.name,
    temperature: data.main.temp,
    humidity: data.main.humidity,
    condition: data.weather[0].description,
    icon: data.weather[0].icon,
  }
}
