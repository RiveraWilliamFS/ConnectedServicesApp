import React from "react";
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { Link } from "expo-router";
import { useCurrentLocation } from "../services/locationService";
import { useCurrentWeather } from "../services/weatherService";

export default function HomeScreen() {
  const { location, loading: locLoading, error: locError } = useCurrentLocation();
  const { data: weather, isLoading: weatherLoading, error: weatherError } = useCurrentWeather(location);

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-slate-950">
      <View className="px-6 pt-16 pb-8">
        <Text className="text-slate-100 text-3xl font-bold mb-2">Connected Services App</Text>
        <Text className="text-slate-400 mb-6">
          Demo of weather, maps, camera, QR and Firebase-backed photo journal.
        </Text>

        <View className="bg-slate-900 rounded-2xl p-4 mb-6">
          <Text className="text-slate-300 font-semibold mb-2">Current Weather</Text>
          {locLoading || weatherLoading ? (
            <View className="flex-row items-center">
              <ActivityIndicator />
              <Text className="text-slate-400 ml-2">Loading weather…</Text>
            </View>
          ) : locError ? (
            <Text className="text-red-400">{locError}</Text>
          ) : weatherError ? (
            <Text className="text-red-400">{weatherError.message}</Text>
          ) : weather ? (
            <View>
              <Text className="text-slate-100 text-2xl font-bold">
                {Math.round(weather.main.temp)}°C
              </Text>
              <Text className="text-slate-300 capitalize">
                {weather.weather[0].description}
              </Text>
              <Text className="text-slate-500 mt-1 text-xs">
                {weather.name} • feels like {Math.round(weather.main.feels_like)}°C
              </Text>
            </View>
          ) : (
            <Text className="text-slate-400">Weather unavailable.</Text>
          )}
        </View>

        <View className="space-y-3">
          <NavButton href="/camera" label="Camera & QR Scanner" />
          <NavButton href="/map" label="Map & Location" />
          <NavButton href="/journal" label="Photo Journal (Enhanced Feature A)" />
          <NavButton href="/profile" label="Profile & Settings" />
        </View>
      </View>
    </ScrollView>
  );
}

function NavButton({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} asChild>
      <TouchableOpacity className="bg-emerald-500 rounded-xl py-3 px-4">
        <Text className="text-slate-950 text-center font-semibold">{label}</Text>
      </TouchableOpacity>
    </Link>
  );
}
