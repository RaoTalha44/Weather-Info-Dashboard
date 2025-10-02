const WeatherCard = ({ data }) => {
  const { name, main, weather, wind } = data;

  return (
    <div className="bg-glass backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/20 text-white w-full max-w-md mx-auto mt-8 transition hover:scale-105">
     
      <h2 className="text-3xl font-bold mb-2 text-neon drop-shadow-md">{name}</h2>
      <p className="text-xl capitalize">{weather[0].description}</p>
      <div className="grid grid-cols-2 gap-4 mt-4 text-lg">
      
        <span>🌡 Temp: {main.temp}°C</span>
        <span>💧 Humidity: {main.humidity}%</span>
        <span>🌬 Wind: {wind.speed} m/s</span>
        <span>☁ Condition: {weather[0].main}</span>
        
        </div>
      
    </div>
  );
};

export default WeatherCard;