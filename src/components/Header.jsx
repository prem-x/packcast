import React from 'react';
import { useWeather } from '../context/WeatherContext';

function Header() {
    const { tempUnit, setTempUnit } = useWeather();

    return (
        <header className="app-header">
            <div className="logo">
                <i className="fa-solid fa-cloud-sun-rain logo-icon"></i>
                <h1>PackCast</h1>
            </div>
            
            <div className="header-controls">
                <div className="unit-toggle-container">
                    <span className="unit-label">°C</span>
                    <label className="switch">
                        <input 
                            type="checkbox" 
                            id="unit-toggle" 
                            checked={tempUnit === 'F'} 
                            onChange={(e) => setTempUnit(e.target.checked ? 'F' : 'C')}
                            aria-label="Toggle Temperature Unit"
                        />
                        <span className="slider round"></span>
                    </label>
                    <span className="unit-label">°F</span>
                </div>
            </div>
        </header>
    );
}

export default Header;
