import React, { useState, useEffect, useMemo } from 'react';
import { useWeather } from '../context/WeatherContext';

// Data-Driven Packing Rules Engine
const PACKING_RULES = [
    {
        id: 'umbrella',
        description: 'Waterproof Umbrella',
        icon: '☔',
        test: (current, forecast) => {
            const mainText = current.condition.text.toLowerCase();
            const willRain = forecast.some(f => f.day.daily_will_it_rain === 1);
            return mainText.includes('rain') || mainText.includes('drizzle') || mainText.includes('thunderstorm') || willRain;
        }
    },
    {
        id: 'heavy_coat',
        description: 'Insulated Heavy Coat',
        icon: '🧥',
        test: (current, forecast) => {
            const currTemp = current.temp_c;
            const minForecastTemp = forecast.some(f => f.day.mintemp_c < 10);
            return currTemp < 10 || minForecastTemp;
        }
    },
    {
        id: 'gloves',
        description: 'Warm Gloves & Scarf',
        icon: '🧤',
        test: (current, forecast) => {
            const currTemp = current.temp_c;
            const minForecastTemp = forecast.some(f => f.day.mintemp_c < 10);
            return currTemp < 10 || minForecastTemp;
        }
    },
    {
        id: 'boots',
        description: 'Waterproof Snow Boots',
        icon: '🥾',
        test: (current, forecast) => {
            const mainText = current.condition.text.toLowerCase();
            const willSnow = forecast.some(f => f.day.daily_will_it_snow === 1);
            const forecastText = forecast.some(f => f.day.condition.text.toLowerCase().includes('snow'));
            return mainText.includes('snow') || mainText.includes('blizzard') || willSnow || forecastText;
        }
    },
    {
        id: 'light_clothes',
        description: 'Lightweight Shorts & Tees',
        icon: '🩳',
        test: (current, forecast) => {
            const currTemp = current.temp_c;
            const maxForecastTemp = forecast.some(f => f.day.maxtemp_c > 30);
            return currTemp > 30 || maxForecastTemp;
        }
    },
    {
        id: 'sunscreen',
        description: 'SPF 50+ Sunscreen',
        icon: '🧴',
        test: (current, forecast) => {
            const hot = current.temp_c > 25 || forecast.some(f => f.day.maxtemp_c > 25);
            const highUv = current.uv >= 4 || forecast.some(f => f.day.uv >= 4);
            return hot && highUv;
        }
    },
    {
        id: 'sunglasses',
        description: 'UV Protection Sunglasses',
        icon: '🕶️',
        test: (current, forecast) => {
            const sunny = current.condition.text.toLowerCase().includes('sunny') || current.condition.text.toLowerCase().includes('clear');
            const uvHigh = current.uv >= 3;
            return sunny || uvHigh;
        }
    },
    {
        id: 'breathable',
        description: 'Breathable/Moisture-wicking fabrics',
        icon: '💨',
        test: (current, forecast) => {
            const humid = current.humidity > 70 || forecast.some(f => f.day.avghumidity > 70);
            const warm = current.temp_c > 18 || forecast.some(f => f.day.avgtemp_c > 18);
            return humid && warm;
        }
    },
    {
        id: 'windbreaker',
        description: 'Windbreaker Jacket',
        icon: '🧥',
        test: (current, forecast) => {
            const windy = current.wind_kph > 20 || forecast.some(f => f.day.maxwind_kph > 20);
            return windy;
        }
    },
    {
        id: 'sweater',
        description: 'Light Sweater/Cardigan',
        icon: '🧶',
        test: (current, forecast) => {
            const mildCurrent = current.temp_c >= 10 && current.temp_c <= 18;
            const mildForecast = forecast.some(f => (f.day.mintemp_c >= 10 && f.day.mintemp_c <= 18));
            return mildCurrent || mildForecast;
        }
    }
];

function PackingPlanner() {
    const { weatherData, isLoading } = useWeather();
    const [checkedItems, setCheckedItems] = useState({});

    // Reset checked items when city/weather data updates
    useEffect(() => {
        setCheckedItems({});
    }, [weatherData]);

    // Derived active suggestions via rules engine
    const activeSuggestions = useMemo(() => {
        if (!weatherData) return [];
        return PACKING_RULES.filter(rule => 
            rule.test(weatherData.current, weatherData.forecast.forecastday)
        );
    }, [weatherData]);

    // Derived packed count
    const checkedCount = useMemo(() => {
        return activeSuggestions.filter(item => checkedItems[item.id]).length;
    }, [activeSuggestions, checkedItems]);

    const handleCheckItem = (id, checked) => {
        setCheckedItems(prev => ({
            ...prev,
            [id]: checked
        }));
    };

    const resetChecklist = () => {
        setCheckedItems({});
    };

    return (
        <div className="card packing-planner-card">
            {isLoading && !weatherData ? (
                <div className="skeleton-glow packing-skeleton">
                    <div className="skeleton-line skeleton-title"></div>
                    <div className="skeleton-line skeleton-text"></div>
                    <div className="skeleton-line skeleton-text"></div>
                    <div className="skeleton-line skeleton-text"></div>
                    <div className="skeleton-line skeleton-text"></div>
                </div>
            ) : weatherData ? (
                <div className="card-content">
                    <div className="packing-header">
                        <h2>Smart Packing Planner</h2>
                        <p>Suggestions based on 3-day forecast</p>
                    </div>
                    
                    <div className="packing-checklist-wrapper">
                        <div className="checklist-meta">
                            <span>{checkedCount} of {activeSuggestions.length} items packed</span>
                            <button className="text-btn" onClick={resetChecklist} type="button">Reset</button>
                        </div>
                        
                        <ul className="packing-list">
                            {activeSuggestions.length === 0 ? (
                                <div className="empty-list-state">
                                    <i className="fa-solid fa-wand-magic-sparkles"></i>
                                    <p>No special items needed. Travel light!</p>
                                </div>
                            ) : (
                                activeSuggestions.map(item => (
                                    <li key={item.id} className="packing-item-li">
                                        <label className="pack-item" htmlFor={`chk-${item.id}`}>
                                            <input 
                                                type="checkbox" 
                                                id={`chk-${item.id}`} 
                                                className="pack-checkbox-input" 
                                                checked={!!checkedItems[item.id]} 
                                                onChange={(e) => handleCheckItem(item.id, e.target.checked)}
                                            />
                                            <div className="custom-checkbox">
                                                <i className="fa-solid fa-check"></i>
                                            </div>
                                            <span className="pack-tag-icon">{item.icon}</span>
                                            <span className="pack-text">{item.description}</span>
                                        </label>
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>
                </div>
            ) : null}
        </div>
    );
}

export default PackingPlanner;
export { PACKING_RULES };
