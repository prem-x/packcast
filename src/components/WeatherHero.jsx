import React from 'react';
import { useWeather } from '../context/WeatherContext';

function WeatherHero() {
    const { weatherData, isLoading, tempUnit } = useWeather();

    const getUVDescription = (uv) => {
        if (uv <= 2) return 'Low';
        if (uv <= 5) return 'Mod';
        if (uv <= 7) return 'High';
        if (uv <= 10) return 'Very High';
        return 'Extreme';
    };

    const formatLocalTime = (localTimeStr) => {
        try {
            const dateObj = new Date(localTimeStr.replace(/-/g, '/'));
            const options = { weekday: 'long', hour: '2-digit', minute: '2-digit', hour12: true };
            return dateObj.toLocaleDateString('en-US', options);
        } catch (e) {
            return localTimeStr;
        }
    };

    return (
        <div className="card weather-hero-card">
            {isLoading && !weatherData ? (
                <div className="skeleton-glow current-weather-skeleton">
                    <div className="skeleton-line skeleton-title"></div>
                    <div className="skeleton-line skeleton-subtitle"></div>
                    <div className="skeleton-circle"></div>
                    <div className="skeleton-line skeleton-text"></div>
                    <div className="skeleton-line skeleton-text-short"></div>
                </div>
            ) : weatherData ? (
                <div className="card-content">
                    <div className="location-info">
                        <h2>{weatherData.location.name}, {weatherData.location.country}</h2>
                        <p><i className="fa-regular fa-clock"></i> {formatLocalTime(weatherData.location.localtime)}</p>
                    </div>
                    
                    <div className="weather-main">
                        <div className="temp-display">
                            <span className="temp-value">
                                {tempUnit === 'C' 
                                    ? Math.round(weatherData.current.temp_c) 
                                    : Math.round(weatherData.current.temp_f)}
                            </span>
                            <span className="temp-degree-symbol">°</span>
                        </div>
                        <div className="condition-display">
                            <img src={`https:${weatherData.current.condition.icon}`} alt={weatherData.current.condition.text} />
                            <span className="weather-status">{weatherData.current.condition.text}</span>
                        </div>
                    </div>

                    <div className="weather-details-grid">
                        <div className="detail-item">
                            <i className="fa-solid fa-droplet detail-icon"></i>
                            <div className="detail-info">
                                <span className="detail-label">Humidity</span>
                                <span className="detail-value">{weatherData.current.humidity}%</span>
                            </div>
                        </div>
                        <div className="detail-item">
                            <i className="fa-solid fa-wind detail-icon"></i>
                            <div className="detail-info">
                                <span className="detail-label">Wind Speed</span>
                                <span className="detail-value">
                                    {tempUnit === 'C' 
                                        ? `${weatherData.current.wind_kph} km/h` 
                                        : `${weatherData.current.wind_mph} mph`}
                                </span>
                            </div>
                        </div>
                        <div className="detail-item">
                            <i className="fa-solid fa-sun detail-icon"></i>
                            <div className="detail-info">
                                <span className="detail-label">UV Index</span>
                                <span className="detail-value">
                                    {weatherData.current.uv} ({getUVDescription(weatherData.current.uv)})
                                </span>
                            </div>
                        </div>
                        <div className="detail-item">
                            <i className="fa-solid fa-temperature-half detail-icon"></i>
                            <div className="detail-info">
                                <span className="detail-label">Feels Like</span>
                                <span className="detail-value">
                                    {tempUnit === 'C' 
                                        ? `${Math.round(weatherData.current.feelslike_c)}°C` 
                                        : `${Math.round(weatherData.current.feelslike_f)}°F`}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            ) : null}
        </div>
    );
}

export default WeatherHero;
