
import { useState, useEffect } from "react";

const API_KEY = "7e104531a9f0dde0056e9f4da6b1e2a0";


const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const INDIAN_CITIES = [
  "Madanapalle","Agra","Ahmedabad","Aizawl","Ajmer","Akola","Aligarh","Allahabad",
  "Alwar","Ambala","Amravati","Amritsar","Anantapur","Asansol","Aurangabad",
  "Bangalore","Bareilly","Belgaum","Bhavnagar","Bhilai","Bhopal","Bhubaneswar",
  "Bikaner","Bilaspur","Chandigarh","Chennai","Coimbatore","Cuttack","Dehradun",
  "Delhi","Dhanbad","Durgapur","Erode","Faridabad","Firozabad","Ghaziabad",
  "Gorakhpur","Gulbarga","Guntur","Gurgaon","Guwahati","Gwalior","Hubli",
  "Hyderabad","Imphal","Indore","Jabalpur","Jaipur","Jalandhar","Jammu",
  "Jamnagar","Jamshedpur","Jodhpur","Kanpur","Kochi","Kohima","Kolkata",
  "Kollam","Kota","Kozhikode","Lucknow","Ludhiana","Madurai","Mangalore",
  "Meerut","Mumbai","Mysore","Nagpur","Nashik","Navi Mumbai","Noida",
  "Patna","Pune","Raipur","Rajkot","Ranchi","Salem","Shillong","Shimla",
  "Siliguri","Srinagar","Surat","Thiruvananthapuram","Tiruchirappalli",
  "Tiruppur","Udaipur","Ujjain","Vadodara","Varanasi","Vijayawada",
  "Visakhapatnam","Warangal",
];
function getWeatherEmoji(condition) {
  const map = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Fog: "🌫️",
    Haze: "🌫️",
  };
  return map[condition] || "🌍";
}


function getBgGradient(condition) {
  const map = {
    Clear: "linear-gradient(135deg, #f7b733 0%, #fc4a1a 100%)",
    Clouds: "linear-gradient(135deg, #636fa4 0%, #e8cbc0 100%)",
    Rain: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    Drizzle: "linear-gradient(135deg, #4b79a1 0%, #283e51 100%)",
    Thunderstorm: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    Snow: "linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)",
    Mist: "linear-gradient(135deg, #757f9a 0%, #d7dde8 100%)",
    Fog: "linear-gradient(135deg, #757f9a 0%, #d7dde8 100%)",
  };
  return map[condition] || "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)";
}
export default function WeatherApp() {
  
  const [city, setCity] = useState(""); 
  const [weather, setWeather] = useState(null); 
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(""); 
  const [, setSearched] = useState(false); 


  async function fetchWeather(cityName) {
    if (!cityName.trim()) return;

    setLoading(true); 
    setError(""); 
    setWeather(null); 
    setSearched(true);

    try {

      const url = `${BASE_URL}?q=${cityName}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url);

    
      if (!response.ok) {
        if (response.status === 404) throw new Error("City not found! Try another name.");
        if (response.status === 401) throw new Error("Invalid API Key. Check your key.");
        throw new Error("Something went wrong. Try again.");
      }

      const data = await response.json();

      setWeather(data);
    } catch (err) {
  
      setError(err.message);
    } finally {
       setLoading(false);
    }
  }

  function handleSearch(e) {
    e.preventDefault(); 
    fetchWeather(city);
  }

  useEffect(() => {
    fetchWeather("London");
    setCity("London");
  }, []); 


  const bg = weather
    ? getBgGradient(weather.weather[0].main)
    : "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)";


  return (
    <div style={{ ...styles.page, background: bg }}>
      <div style={styles.card}>
        {/* App Title */}
        <h1 style={styles.title}>🌤️ Weather Now</h1>

        {/* Search Form */}
        <form onSubmit={handleSearch} style={styles.form}>
          <input
            style={styles.input}
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)} 
          />
          <button style={styles.button} type="submit">
            Search
          </button>
        </form>

        {/* Loading State */}
        {loading && <p style={styles.info}>⏳ Fetching weather...</p>}

        {/* Error State */}
        {error && <p style={styles.error}>⚠️ {error}</p>}

        {/* Weather Data - only renders if weather object exists */}
        {weather && !loading && (
          <div style={styles.result}>
            {/* City name and country */}
            <h2 style={styles.cityName}>
              {weather.name}, {weather.sys.country}
            </h2>

            {/* Big weather emoji */}
            <div style={styles.emoji}>
              {getWeatherEmoji(weather.weather[0].main)}
            </div>

            {/* Temperature - weather.main.temp is a number like 22.5 */}
            <p style={styles.temp}>{Math.round(weather.main.temp)}°C</p>

            {/* Feels like temp */}
            <p style={styles.feelsLike}>
              Feels like {Math.round(weather.main.feels_like)}°C
            </p>

            {/* Weather description like "clear sky" or "light rain" */}
            <p style={styles.description}>
              {weather.weather[0].description
                .split(" ")
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(" ")}
            </p>

            {/* Extra stats in a grid */}
            <div style={styles.statsGrid}>
              <StatBox label="💧 Humidity" value={`${weather.main.humidity}%`} />
              <StatBox label="💨 Wind" value={`${weather.wind.speed} m/s`} />
              <StatBox label="👁️ Visibility" value={`${(weather.visibility / 1000).toFixed(1)} km`} />
              <StatBox label="🌡️ Min / Max" value={`${Math.round(weather.main.temp_min)}° / ${Math.round(weather.main.temp_max)}°`} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatBox({ label, value }) {
  return (
    <div style={styles.statBox}>
      <span style={styles.statLabel}>{label}</span>
      <span style={styles.statValue}>{value}</span>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Georgia', serif",
    transition: "background 1s ease",
    padding: "20px",
  },
  card: {
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(20px)",
    borderRadius: "24px",
    padding: "40px 36px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 8px 40px rgba(0,0,0,0.3)",
    color: "#fff",
    textAlign: "center",
    border: "1px solid rgba(255,255,255,0.2)",
  },
  title: {
    fontSize: "1.8rem",
    marginBottom: "24px",
    fontWeight: "bold",
    letterSpacing: "1px",
  },
  form: {
    display: "flex",
    gap: "8px",
    marginBottom: "24px",
  },
  input: {
    flex: 1,
    padding: "12px 16px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.3)",
    background: "rgba(255,255,255,0.15)",
    color: "#fff",
    fontSize: "1rem",
    outline: "none",
  },
  button: {
    padding: "12px 20px",
    borderRadius: "12px",
    border: "none",
    background: "rgba(255,255,255,0.3)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "0.95rem",
    transition: "background 0.2s",
  },
  info: { color: "rgba(255,255,255,0.7)", fontSize: "1rem" },
  error: { color: "#ff6b6b", fontSize: "1rem", fontWeight: "bold" },
  result: { marginTop: "8px" },
  cityName: { fontSize: "1.5rem", fontWeight: "bold", marginBottom: "8px" },
  emoji: { fontSize: "5rem", margin: "8px 0" },
  temp: { fontSize: "3.5rem", fontWeight: "bold", margin: "0" },
  feelsLike: { fontSize: "0.95rem", color: "rgba(255,255,255,0.7)", margin: "4px 0 8px" },
  description: { fontSize: "1.1rem", marginBottom: "20px", fontStyle: "italic" },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    marginTop: "12px",
  },
  statBox: {
    background: "rgba(255,255,255,0.12)",
    borderRadius: "12px",
    padding: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    border: "1px solid rgba(255,255,255,0.15)",
  },
  statLabel: { fontSize: "0.75rem", color: "rgba(255,255,255,0.65)" },
  statValue: { fontSize: "1rem", fontWeight: "bold" },
};
