import React, { useState } from 'react';
import { useWeather } from '../context/WeatherContext';

function SearchBar() {
    const { fetchWeather, searchHistory, setError, setIsLoading } = useWeather();
    const [cityInput, setCityInput] = useState('');

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (cityInput.trim() !== '') {
            fetchWeather(cityInput);
            setCityInput('');
        }
    };

    const handleGeolocation = () => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser.');
            return;
        }

        setIsLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                fetchWeather(`${lat},${lon}`);
            },
            (error) => {
                console.error('Geolocation Error:', error);
                setIsLoading(false);
                let msg = 'Unable to retrieve location.';
                if (error.code === error.PERMISSION_DENIED) {
                    msg = 'Location access denied. Please type a city name.';
                } else if (error.code === error.POSITION_UNAVAILABLE) {
                    msg = 'Location coordinates unavailable.';
                } else if (error.code === error.TIMEOUT) {
                    msg = 'Location request timed out.';
                }
                setError(msg);
            },
            { timeout: 8000 }
        );
    };

    return (
        <section className="search-section">
            <form onSubmit={handleSearchSubmit} className="search-form">
                <div className="input-wrapper">
                    <i className="fa-solid fa-magnifying-glass search-icon"></i>
                    <input 
                        type="text" 
                        id="city-input" 
                        placeholder="Search for a city (e.g., Paris, Tokyo)..." 
                        value={cityInput}
                        onChange={(e) => setCityInput(e.target.value)}
                        autoComplete="off" 
                        required
                    />
                    <button 
                        type="button" 
                        className="geo-btn" 
                        onClick={handleGeolocation}
                        title="Use my current location"
                    >
                        <i className="fa-solid fa-location-crosshairs"></i>
                    </button>
                </div>
                <button type="submit" className="search-submit-btn">
                    <span>Search</span>
                    <i className="fa-solid fa-arrow-right"></i>
                </button>
            </form>
            
            {searchHistory.length > 0 && (
                <div className="search-history-container">
                    <span className="history-title">Recent:</span>
                    <div className="search-history-badges">
                        {searchHistory.map((city, idx) => (
                            <button 
                                key={idx}
                                type="button" 
                                className="history-badge"
                                onClick={() => fetchWeather(city)}
                            >
                                <i className="fa-solid fa-clock-rotate-left"></i> {city}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}

export default SearchBar;



