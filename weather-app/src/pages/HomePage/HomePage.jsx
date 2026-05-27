import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./HomePage.css"

const HomePage = () => {
    const [city, setCity] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        if (city.trim()) {
            navigate(`/city/${encodeURIComponent(city.trim())}`)
        } else {
            setError("Введите название города")
        }
    }

    return (
        <div className="home-page">
            <div className="hero">
                <h2>Узнайте погоду в любом городе</h2>
                <p>Введите название города для получения текущей погоды и прогноза</p>
                
                <form className="search-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => {
                            setCity(e.target.value)
                            setError("")
                        }}
                        placeholder="Например: Москва, London, Tokyo"
                        className="search-input"
                    />
                    <button type="submit" className="search-button">
                        Узнать погоду
                    </button>
                </form>
                
                {error && <div className="error-message">{error}</div>}
                
                <div className="popular-cities">
                    <h3>Популярные города:</h3>
                    <div className="cities-list">
                        {["Москва", "Санкт-Петербург", "Нью-Йорк", "Лондон", "Токио", "Париж"].map(cityName => (
                            <button
                                key={cityName}
                                className="city-button"
                                onClick={() => navigate(`/city/${cityName}`)}
                            >
                                {cityName}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomePage
