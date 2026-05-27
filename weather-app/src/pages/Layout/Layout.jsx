import { Outlet, Link } from "react-router-dom"
import "./Layout.css"

const Layout = () => {
    return (
        <div className="layout">
            <header className="header">
                <nav>
                    <Link to="/" className="nav-link">Главная</Link>
                </nav>
                <h1 className="title">Погодное приложение</h1>
            </header>
            <main className="main-content">
                <Outlet />
            </main>
            <footer className="footer">
                <p>© 2024 Weather App | Данные от OpenWeatherMap</p>
            </footer>
        </div>
    )
}

export default Layout
