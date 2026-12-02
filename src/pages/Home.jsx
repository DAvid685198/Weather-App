
import { useState, useEffect } from 'react'
import { fetchWeather } from '../services/weatherService'

function Home() {
  const [city, setCity] = useState('Kathmandu')

  // Load saved temperature preference
  const [unit, setUnit] = useState(() => {
    return localStorage.getItem('temperatureUnit') || 'C'
  })

  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const cities = [
    'Kathmandu',
    'London',
    'Tokyo',
    'New York',
    'Sydney',
    'Dubai',
  ]

  // Fetch weather whenever the selected city changes
  useEffect(() => {
    let ignore = false

    async function getWeather() {
      setLoading(true)
      setError('')

      try {
        const data = await fetchWeather(city)

        if (!ignore) {
          setWeather(data)
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message)
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    getWeather()

    return () => {
      ignore = true
    }
  }, [city])

  // Save temperature preference to Local Storage
  useEffect(() => {
    localStorage.setItem('temperatureUnit', unit)
  }, [unit])

  // Convert Celsius to Fahrenheit
  const displayTemperature = (temperature) => {
    if (unit === 'F') {
      return (temperature * 9 / 5 + 32).toFixed(1)
    }

    return temperature.toFixed(1)
  }

  return (
    <div className="weather-container">

      <div className="weather-header">
        <h1>Weather Dashboard</h1>
        <p>Check the current weather around the world.</p>
      </div>

      <div className="weather-controls">

        <div>
          <label htmlFor="city">Select City</label>

          <select
            id="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            {cities.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>
        </div>

        <div className="unit-control">
          <span>Temperature Unit</span>

          <button
            className={unit === 'C' ? 'selected' : ''}
            onClick={() => setUnit('C')}
          >
            °C
          </button>

          <button
            className={unit === 'F' ? 'selected' : ''}
            onClick={() => setUnit('F')}
          >
            °F
          </button>
        </div>

      </div>

      <div className="weather-card">

        {loading && <p>Loading weather information...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && weather && (
          <>
            <h2>{weather.city}</h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt={weather.condition}
              width="100"
            />

            <h1 className="temperature">
              {displayTemperature(weather.temperature)}°{unit}
            </h1>

            <p className="condition">
              {weather.condition}
            </p>

            <div className="weather-details">

              <div className="detail-box">
                <span>💧</span>
                <h3>Humidity</h3>
                <p>{weather.humidity}%</p>
              </div>

              <div className="detail-box">
                <span>🌤️</span>
                <h3>Conditions</h3>
                <p>{weather.condition}</p>
              </div>

            </div>
          </>
        )}

      </div>

    </div>
  )
}

export default Home
