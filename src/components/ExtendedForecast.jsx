import React from 'react';
import { useWeather } from '../context/WeatherContext';

function ExtendedForecast() {
    const { weatherData, isLoading, tempUnit } = useWeather();

    const formatForecastDayName = (dateStr, index) => {
        if (index === 0) return 'Today';
        if (index === 1) return 'Tomorrow';
        try {
            const dateObj = new Date(dateStr.replace(/-/g, '/'));
            return dateObj.toLocaleDateString('en-US', { weekday: 'long' });
        } catch (e) {
            return dateStr;
        }
    };

    return (
        <section className="section-container forecast-section" style={{ marginTop: '25px' }}>
            <h3>3-Day Extended Forecast</h3>
            {isLoading && !weatherData ? (
                <div className="skeleton-glow forecast-skeleton">
                    <div className="forecast-skeleton-grid">
                        <div className="skeleton-card"></div>
                        <div className="skeleton-card"></div>
                        <div className="skeleton-card"></div>
                    </div>
                </div>
            ) : weatherData ? (
                <div className="forecast-grid">
                    {weatherData.forecast.forecastday.map((day, idx) => (
                        <div key={idx} className="forecast-card card">
                            <span className="forecast-day-name">{formatForecastDayName(day.date, idx)}</span>
                            <img src={`https:${day.day.condition.icon}`} alt={day.day.condition.text} className="forecast-icon" />
                            <span className="forecast-status">{day.day.condition.text}</span>
                            <div className="forecast-temps">
                                <span className="max-temp" title="Maximum Temperature">
                                    {tempUnit === 'C' ? `${Math.round(day.day.maxtemp_c)}°` : `${Math.round(day.day.maxtemp_f)}°`}
                                </span>
                                <span className="min-temp" title="Minimum Temperature">
                                    {tempUnit === 'C' ? `${Math.round(day.day.mintemp_c)}°` : `${Math.round(day.day.mintemp_f)}°`}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : null}
        </section>
    );
}

export default ExtendedForecast;
