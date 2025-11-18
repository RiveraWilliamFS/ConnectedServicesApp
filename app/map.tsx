import React from "react";
import { View, Text } from "react-native";
import { Link } from "expo-router";
import { useCurrentLocation } from "../services/locationService";

export default function MapWebScreen() {
  const { location, loading, error } = useCurrentLocation();

  return (
    <View className="flex-1 bg-slate-950 px-4 pt-12 pb-4">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-slate-100 text-2xl font-bold">Map (Web)</Text>
        <Link href="/" className="text-emerald-400">
          Back
        </Link>
      </View>

      {loading ? (
        <Text className="text-slate-400">Getting your location…</Text>
      ) : error || !location ? (
        <Text className="text-red-400">{error ?? "Location unavailable"}</Text>
      ) : (
        <View className="bg-slate-900 rounded-2xl p-4">
          <Text className="text-slate-300 mb-2">Your coordinates</Text>
          <Text className="text-slate-100">
            Lat: {location.coords.latitude.toFixed(4)}, Lon:{" "}
            {location.coords.longitude.toFixed(4)}
          </Text>
          <Text className="text-slate-400 mt-3">
            On native devices this screen shows a live interactive map. On web we show the raw
            coordinates instead as a graceful fallback.
          </Text>
        </View>
      )}
    </View>
  );
}
