import React, { useMemo } from 'react';
import { useWeather } from '../context/WeatherContext';

function HourlyForecast() {
    const { weatherData, isLoading, tempUnit } = useWeather();

    // Derived hourly forecast (Next 12 hours from current epoch)
    const hourlyForecastList = useMemo(() => {
        if (!weatherData) return [];
        const forecast = weatherData.forecast.forecastday;
        const todayHours = forecast[0].hour;
        const tomorrowHours = forecast[1] ? forecast[1].hour : [];
        const allHours = [...todayHours, ...tomorrowHours];

        const currentEpoch = weatherData.current.last_updated_epoch || Math.floor(Date.now() / 1000);
        let startIndex = allHours.findIndex(h => h.time_epoch >= currentEpoch);
        
        if (startIndex === -1) {
            const localHour = new Date(weatherData.location.localtime.replace(/-/g, '/')).getHours();
            startIndex = localHour;
        }

        return allHours.slice(startIndex, startIndex + 12);
    }, [weatherData]);

    const formatHourlyTime = (timeStr) => {
        try {
            const dateObj = new Date(timeStr.replace(/-/g, '/'));
            let hours = dateObj.getHours();
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours ? hours : 12;
            return `${hours} ${ampm}`;
        } catch (e) {
            return timeStr;
        }
    };

    return (
        <section className="section-container hourly-section" style={{ marginTop: '25px' }}>
            <h3>Hourly Forecast (Next 12 Hours)</h3>
            {isLoading && !weatherData ? (
                <div className="skeleton-glow hourly-skeleton">
                    <div className="skeleton-strip"></div>
                </div>
            ) : weatherData ? (
                <div className="hourly-strip-wrapper">
                    <div className="hourly-strip">
                        {hourlyForecastList.map((hour, idx) => (
                            <div key={idx} className="hourly-card">
                                <span className="hourly-time">{formatHourlyTime(hour.time)}</span>
                                <img 
                                    src={`https:${hour.condition.icon}`} 
                                    alt={hour.condition.text} 
                                    className="hourly-icon"
                                    title={hour.condition.text} 
                                />
                                <span className="hourly-temp">
                                    {tempUnit === 'C' 
                                        ? `${Math.round(hour.temp_c)}°` 
                                        : `${Math.round(hour.temp_f)}°`}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            ) : null}
        </section>
    );
}

export default HourlyForecast;
