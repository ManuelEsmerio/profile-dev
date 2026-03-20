"use client"

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Cloud, Droplets, Wind, Search, Sun, CloudRain, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const mockWeatherData = {
  "London": { temp: 15, condition: "Cloudy", humidity: 72, wind: 12 },
  "New York": { temp: 22, condition: "Sunny", humidity: 45, wind: 8 },
  "Tokyo": { temp: 19, condition: "Rainy", humidity: 88, wind: 15 },
  "Paris": { temp: 17, condition: "Cloudy", humidity: 65, wind: 10 },
  "Madrid": { temp: 28, condition: "Sunny", humidity: 30, wind: 5 },
};

export const WeatherDemo = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = () => {
    if (!city.trim()) return;

    // Búsqueda insensible a mayúsculas
    const cityName = Object.keys(mockWeatherData).find(
      key => key.toLowerCase() === city.trim().toLowerCase()
    );

    if (cityName) {
      setWeather(mockWeatherData[cityName as keyof typeof mockWeatherData]);
      setError(null);
    } else {
      setWeather(null);
      setError(`No pudimos encontrar datos para "${city}". Prueba con "London", "New York" o "Tokyo".`);
    }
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
          placeholder="Busca 'London' o 'Tokyo'..." 
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            if (error) setError(null);
          }}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          className="bg-white/5 border-white/10 focus:border-primary/50"
        />
        <Button onClick={handleSearch} size="icon" className="bg-primary hover:bg-primary/90 shrink-0">
          <Search size={18} />
        </Button>
      </div>

      {error && (
        <Alert variant="destructive" className="max-w-sm bg-destructive/10 border-destructive/20 text-destructive animate-in fade-in zoom-in duration-300">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Ciudad no encontrada</AlertTitle>
          <AlertDescription>
            {error}
          </AlertDescription>
        </Alert>
      )}

      {weather && !error ? (
        <div className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-center">{getIcon(weather.condition)}</div>
          <div>
            <div className="text-5xl font-bold tracking-tighter">{weather.temp}°C</div>
            <div className="text-muted-foreground uppercase tracking-widest text-sm font-bold">{weather.condition}</div>
          </div>
          
          <div className="grid grid-cols-2 gap-12 pt-4">
            <div className="flex flex-col items-center gap-1">
              <Droplets size={20} className="text-blue-400" />
              <span className="text-[10px] text-muted-foreground uppercase font-bold">Humedad</span>
              <span className="font-bold">{weather.humidity}%</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Wind size={20} className="text-primary" />
              <span className="text-[10px] text-muted-foreground uppercase font-bold">Viento</span>
              <span className="font-bold">{weather.wind} km/h</span>
            </div>
          </div>
        </div>
      ) : !error && (
        <div className="text-muted-foreground italic animate-pulse text-sm">Escribe una ciudad para ver la magia...</div>
      )}
    </div>
  );
};
