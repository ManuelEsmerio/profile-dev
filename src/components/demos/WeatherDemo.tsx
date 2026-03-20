"use client"

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Cloud, Droplets, Wind, Search, Sun, CloudRain } from 'lucide-react';

const mockWeatherData = {
  "London": { temp: 15, condition: "Cloudy", humidity: 72, wind: 12 },
  "New York": { temp: 22, condition: "Sunny", humidity: 45, wind: 8 },
  "Tokyo": { temp: 19, condition: "Rainy", humidity: 88, wind: 15 },
  "Default": { temp: 20, condition: "Clear", humidity: 50, wind: 10 }
};

export const WeatherDemo = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<any>(null);

  const handleSearch = () => {
    const data = mockWeatherData[city as keyof typeof mockWeatherData] || mockWeatherData.Default;
    setWeather(data);
  };

  const getIcon = (condition: string) => {
    switch (condition) {
      case 'Sunny': return <Sun className="text-yellow-400" size={48} />;
      case 'Rainy': return <CloudRain className="text-blue-400" size={48} />;
      default: return <Cloud className="text-gray-400" size={48} />;
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 space-y-8">
      <div className="flex w-full max-w-sm gap-2">
        <Input 
          placeholder="Try 'London' or 'Tokyo'..." 
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="bg-white/5 border-white/10"
        />
        <Button onClick={handleSearch} size="icon"><Search size={18} /></Button>
      </div>

      {weather ? (
        <div className="text-center space-y-6 animate-fade-in">
          <div className="flex justify-center">{getIcon(weather.condition)}</div>
          <div>
            <div className="text-5xl font-bold">{weather.temp}°C</div>
            <div className="text-muted-foreground uppercase tracking-widest text-sm font-bold">{weather.condition}</div>
          </div>
          
          <div className="grid grid-cols-2 gap-8 pt-4">
            <div className="flex flex-col items-center gap-1">
              <Droplets size={20} className="text-blue-400" />
              <span className="text-xs text-muted-foreground uppercase">Humidity</span>
              <span className="font-bold">{weather.humidity}%</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Wind size={20} className="text-primary" />
              <span className="text-xs text-muted-foreground uppercase">Wind</span>
              <span className="font-bold">{weather.wind} km/h</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-muted-foreground italic">Enter a city to see the magic</div>
      )}
    </div>
  );
};
