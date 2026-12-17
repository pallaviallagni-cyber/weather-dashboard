
import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Search,
  MapPin,
  Droplets,
  Wind,
  Thermometer,
  Sun,
  Cloud,
  CloudRain,
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { getWeather } from "./weather";
import "./App.css";

function WeatherIcon({ code }: { code: number }) {
  if (code === 0) return <Sun size={35} />;
  if (code >= 51 && code <= 67) return <CloudRain size={35} />;
  if (code >= 71 && code <= 82) return <CloudRain size={35} />;
  if (code >= 95) return <CloudRain size={35} />;
  return <Cloud size={35} />;
}

function weatherText(code: number) {
  if (code === 0) return "Clear Sky";
  if (code <= 3) return "Partly Cloudy";
  if (code <= 48) return "Foggy";
  if (code <= 67) return "Rainy";
  if (code <= 77) return "Snowy";
  if (code <= 82) return "Rain Showers";
  if (code >= 95) return "Thunderstorm";
  return "Cloudy";
}

function App() {
  const [city, setCity] = useState("Hyderabad");
  const [search, setSearch] = useState("");

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["weather", city],
    queryFn: () => getWeather(city),
  });

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const value = search.trim();

    if (value) {
      setCity(value);
      setSearch("");
    }
  }

  const chartData = data?.hourly.time
    .slice(0, 24)
    .map((time, index) => ({
      time: new Date(time).toLocaleTimeString("en", {
        hour: "numeric",
      }),
      temperature: data.hourly.temperature_2m[index],
    }));

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <Sun size={32} />
          <h1>Weatherly</h1>
        </div>

        <form onSubmit={handleSearch} className="search">
          <Search size={20} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search city..."
            aria-label="Search city"
          />

          <button type="submit">Search</button>
        </form>
      </header>

      <main>
        {isLoading && (
          <div className="message">
            Loading weather information...
          </div>
        )}

        {isError && (
          <div className="error">
            <p>
              {error instanceof Error
                ? error.message
                : "Something went wrong"}
            </p>

            <button onClick={() => refetch()}>
              Try Again
            </button>
          </div>
        )}

        {data && (
          <>
            <section className="hero">
              <div>
                <p className="location">
                  <MapPin size={18} />
                  {data.city}, {data.country}
                </p>

                <h2>Today's Weather</h2>

                <div className="temperature">
                  {Math.round(data.current.temperature_2m)}°
                </div>

                <h3>
                  {weatherText(data.current.weather_code)}
                </h3>

                <p className="feels">
                  Feels like{" "}
                  {Math.round(data.current.apparent_temperature)}°C
                </p>
              </div>

              <div className="weather-icon">
                <WeatherIcon
                  code={data.current.weather_code}
                />
              </div>
            </section>

            <section className="stats">
              <div className="stat-card">
                <Droplets />
                <p>Humidity</p>
                <h3>
                  {data.current.relative_humidity_2m}%
                </h3>
              </div>

              <div className="stat-card">
                <Wind />
                <p>Wind Speed</p>
                <h3>
                  {data.current.wind_speed_10m} km/h
                </h3>
              </div>

              <div className="stat-card">
                <Thermometer />
                <p>Feels Like</p>
                <h3>
                  {data.current.apparent_temperature}°C
                </h3>
              </div>
            </section>

            <section className="panel">
              <h2>24-Hour Temperature Forecast</h2>

              <div className="chart">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis unit="°" />
                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="temperature"
                      stroke="#38bdf8"
                      strokeWidth={3}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="panel">
              <h2>7-Day Forecast</h2>

              <div className="forecast">
                {data.daily.time.map((day, index) => (
                  <div className="forecast-card" key={day}>
                    <p>
                      {new Date(day + "T12:00:00")
                        .toLocaleDateString("en", {
                          weekday: "short",
                        })}
                    </p>

                    <WeatherIcon
                      code={data.daily.weather_code[index]}
                    />

                    <h3>
                      {Math.round(
                        data.daily.temperature_2m_max[index]
                      )}°
                    </h3>

                    <p>
                      {Math.round(
                        data.daily.temperature_2m_min[index]
                      )}° min
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <footer>
        Weather data provided by Open-Meteo
      </footer>
    </div>
  );
}

export default App;
