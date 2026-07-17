import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the Context
const WeatherContext = createContext();

// Constants
const API_KEY = '7e82d491021c42848fc41541261707';
const BASE_URL = 'https://api.weatherapi.com/v1/forecast.json';
const DEFAULT_CITY = 'London';



export function WeatherProvider({ children }) {
    const [weatherData, setWeatherData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [tempUnit, setTempUnit] = useState('C');
    const [searchHistory, setSearchHistory] = useState([]);

    // Load history and default weather on mount
    useEffect(() => {
        const rawHistory = localStorage.getItem('packcast_react_history');
        let parsedHistory = [];
        if (rawHistory) {
            try {
                parsedHistory = JSON.parse(rawHistory);
                setSearchHistory(parsedHistory);
            } catch (e) {
                console.error(e);
            }
        }
        const initialCity = parsedHistory.length > 0 ? parsedHistory[0] : DEFAULT_CITY;
        fetchWeather(initialCity);
    }, []);



    const fetchWeather = async (query) => {
        if (!query || query.trim() === '') return;
        setIsLoading(true);
        setError(null);

        try {
            const url = `${BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(query.trim())}&days=3&aqi=no&alerts=no`;
            const response = await fetch(url);
            
            if (!response.ok) {
                if (response.status === 400 || response.status === 404) {
                    throw new Error('City not found. Please try a different location.');
                } else {
                    throw new Error('Network error. Unable to retrieve weather data.');
                }
            }
            
            const data = await response.json();
            setWeatherData(data);
            addToHistory(data.location.name);

        } catch (err) {
            console.error('Fetch error:', err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const addToHistory = (city) => {
        if (!city) return;
        setSearchHistory(prevHistory => {
            const filtered = prevHistory.filter(c => c.toLowerCase() !== city.toLowerCase());
            const newHistory = [city, ...filtered].slice(0, 5);
            localStorage.setItem('packcast_react_history', JSON.stringify(newHistory));
            return newHistory;
        });
    };

    return (
        <WeatherContext.Provider value={{
            weatherData,
            isLoading,
            setIsLoading,
            error,
            setError,
            tempUnit,
            setTempUnit,
            searchHistory,
            fetchWeather
        }}>
            {children}
        </WeatherContext.Provider>
    );
}

// Custom hook to consume context
export function useWeather() {
    const context = useContext(WeatherContext);
    if (!context) {
        throw new Error('useWeather must be used within a WeatherProvider');
    }
    return context;
}
