import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import "./CityDetails.css"

const CityDetails = () => {
    const { cityName } = useParams()
    const [weatherData, setWeatherData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                setLoading(true)
                const API_KEY = "5d695c3783518a097d4221002b805414" 
                const response = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=ru`
                )
                
                if (!response.ok) {
                    throw new Error("Город не найден")
                }
                
                const data = await response.json()
                setWeatherData(data)
                setError("")
            } catch (err) {
                setError(err.message)
                setWeatherData(null)
            } finally {
                setLoading(false)
            }
        }

        if (cityName) {
            fetchWeather()
        }
    }, [cityName])

    if (loading) {
        return <div className="loading">Загрузка погоды для {cityName}...</div>
    }

    if (error) {
        return (
            <div className="error-container">
                <h2>Ошибка: {error}</h2>
                <Link to="/" className="back-link">Вернуться на главную</Link>
            </div>
        )
    }

    return (
        <div className="city-details">
            <Link to="/" className="back-link">← Назад к поиску</Link>
            
            <div className="weather-card">
                <h2>{weatherData.name}, {weatherData.sys.country}</h2>
                
                <div className="current-weather">
                    <div className="temperature">
                        {Math.round(weatherData.main.temp)}°C
                    </div>
                    <div className="weather-info">
                        <p>Ощущается как: {Math.round(weatherData.main.feels_like)}°C</p>
                        <p>Влажность: {weatherData.main.humidity}%</p>
                        <p>Давление: {weatherData.main.pressure} hPa</p>
                        <p>Ветер: {weatherData.wind.speed} м/с</p>
                        <p>Погода: {weatherData.weather[0].description}</p>
                    </div>
                </div>
                
                <div className="additional-info">
                    <div className="info-item">
                        <span>Мин. температура:</span>
                        <span>{Math.round(weatherData.main.temp_min)}°C</span>
                    </div>
                    <div className="info-item">
                        <span>Макс. температура:</span>
                        <span>{Math.round(weatherData.main.temp_max)}°C</span>
                    </div>
                    <div className="info-item">
                        <span>Восход солнца:</span>
                        <span>{new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString()}</span>
                    </div>
                    <div className="info-item">
                        <span>Закат солнца:</span>
                        <span>{new Date(weatherData.sys.sunset * 1000).toLocaleTimeString()}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CityDetails
