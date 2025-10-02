import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ErrorMessage from "./components/ErrorMessage";

const weather_dashboard = "2b9aa750ad6982ac3fefc44561bf4fa2"; // Replace with your actual OpenWeatherMap key

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (city) => {
    const targetCity = city.trim() || "Lahore";
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${targetCity}&units=metric&appid=${weather_dashboard}`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        setError(data.message);
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("Lahore");
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 via-indigo-600 to-dark flex flex-col items-center justify-start p-4 text-white">
      <h1 className="text-4xl font-bold mt-6 drop-shadow-lg">🌦 Weather Dashboard</h1>
      <SearchBar onSearch={fetchWeather} />
      {loading && <p className="mt-4 animate-pulse">Loading weather data...</p>}
      {error && <ErrorMessage message={error} />}
      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

export default App;
