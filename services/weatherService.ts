import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import type * as Location from "expo-location";

const OPEN_WEATHER_BASE = "https://api.openweathermap.org/data/2.5/weather";

export function useCurrentWeather(location: Location.LocationObject | null) {
  return useQuery({
    queryKey: ["weather", location?.coords.latitude, location?.coords.longitude],
    enabled: !!location,
    queryFn: async () => {
      if (!location) throw new Error("Location missing");

      const apiKey = process.env.EXPO_PUBLIC_OPEN_WEATHER_KEY;
      if (!apiKey) {
        throw new Error("Missing EXPO_PUBLIC_OPEN_WEATHER_KEY");
      }

      const { latitude, longitude } = location.coords;

      const res = await axios.get(OPEN_WEATHER_BASE, {
        params: {
          lat: latitude,
          lon: longitude,
          units: "metric",
          appid: apiKey
        },
        timeout: 10000
      });

      return res.data;
    }
  });
}
