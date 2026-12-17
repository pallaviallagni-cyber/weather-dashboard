
import { http, HttpResponse } from "msw";

export const handlers = [
  http.get(
    "https://geocoding-api.open-meteo.com/v1/search",
    () => {
      return HttpResponse.json({
        results: [
          {
            name: "Hyderabad",
            country: "India",
            latitude: 17.385,
            longitude: 78.4867,
          },
        ],
      });
    }
  ),

  http.get(
    "https://api.open-meteo.com/v1/forecast",
    () => {
      const now = new Date();

      const times = Array.from(
        { length: 168 },
        (_, i) => {
          const date = new Date(
            now.getTime() + i * 3600000
          );

          return date.toISOString().slice(0, 16);
        }
      );

      const days = Array.from(
        { length: 7 },
        (_, i) => {
          const date = new Date(
            now.getTime() + i * 86400000
          );

          return date.toISOString().slice(0, 10);
        }
      );

      return HttpResponse.json({
        current: {
          temperature_2m: 29,
          relative_humidity_2m: 65,
          apparent_temperature: 32,
          wind_speed_10m: 12,
          weather_code: 1,
        },

        hourly: {
          time: times,
          temperature_2m: times.map(
            (_, i) => 25 + Math.sin(i / 4) * 5
          ),
        },

        daily: {
          time: days,
          temperature_2m_max: [32, 31, 33, 30, 29, 32, 31],
          temperature_2m_min: [23, 22, 24, 21, 20, 23, 22],
          weather_code: [1, 2, 3, 61, 1, 2, 0],
        },
      });
    }
  ),
];
