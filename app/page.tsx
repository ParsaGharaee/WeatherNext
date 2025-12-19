"use client";

import { useState } from "react";
import WeatherChart from "@/components/WeatherChart";
import SearchCity from "@/components/SearchCity";
import { getWeather } from "@/lib/weather";

export default function Home() {
  const [city, setCity] = useState("Tehran");
  const [chartData, setChartData] = useState<any[]>([]);
  const [currentTemp, setCurrentTemp] = useState<number | null>(null); 
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchCity = async (cityName: string) => {
    try {
      setLoading(true);
      setError("");

      const data = await getWeather(cityName);

      setCity(cityName);
      setCurrentTemp(data.current.temp_c);

      const formatted = data.forecast.forecastday.map((day: any) => ({
        date: day.date,
        temp: day.day.avgtemp_c,
      }));

      setChartData(formatted);
    } catch {
      setError(" شهر پیدا نشد");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-sky-100 p-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-2xl font-bold text-gray-800">
           اپ هواشناسی
        </h1>

        <SearchCity onSearch={searchCity} />

        {loading && <p>در حال دریافت اطلاعات...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {currentTemp !== null && (
          <div className="mb-4 rounded-xl bg-white p-4 shadow">
            <p className="text-lg">
              دمای فعلی {city}:
              <span className="font-bold"> {currentTemp}°C</span>
            </p>
          </div>
        )}

        {chartData.length > 0 && (
          <WeatherChart data={chartData} city={city} />
        )}
      </div>
    </main>
  );
}
