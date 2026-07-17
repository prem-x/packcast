import React from 'react';
import { WeatherProvider, useWeather } from './context/WeatherContext';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import WeatherHero from './components/WeatherHero';
import PackingPlanner from './components/PackingPlanner';
import HourlyForecast from './components/HourlyForecast';
import ExtendedForecast from './components/ExtendedForecast';
import './App.css';

// Dashboard layout container which accesses global error and loading states from context
function DashboardContent() {
    const { error, setError, isLoading } = useWeather();

    return (
        <main className="main-dashboard" style={{ position: 'relative' }}>
            
            {/* Global overlay loading spinner during fetch queries */}
            {isLoading && (
                <div className="loading-overlay">
                    <div className="spinner"></div>
                    <p>Retrieving weather details...</p>
                </div>
            )}

            {/* Styled inline error alert bar */}
            {error && (
                <div className="error-container" style={{ marginBottom: '20px' }}>
                    <i className="fa-solid fa-circle-exclamation error-icon"></i>
                    <span>{error}</span>
                    <button className="close-error-btn" onClick={() => setError(null)} type="button">
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </div>
            )}

            {/* Current Weather card and packing suggestions checklist */}
            <div className="dashboard-grid">
                <WeatherHero />
                <PackingPlanner />
            </div>

            {/* Scrollable Hourly Strip */}
            <HourlyForecast />

            {/* 3-Day Forecast Grid */}
            <ExtendedForecast />
        </main>
    );
}


function AppContent() {
    const { weatherData, isLoading } = useWeather();

    if (isLoading && !weatherData) {
        return (
            <div className="initial-loader">
                <div className="spinner"></div>
                <p>Loading PackCast...</p>
            </div>
        );
    }

    return (
        <div className="app-container">
            <Header />
            <SearchBar />
            <DashboardContent />
            
            
        </div>
    );
}


function App() {
    return (
        <WeatherProvider>
            <AppContent />
        </WeatherProvider>
    );
}

export default App;
