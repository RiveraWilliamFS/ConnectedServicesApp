import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, Alert } from "react-native";
import { Link } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { useCurrentLocation } from "../services/locationService";
import { useCurrentWeather } from "../services/weatherService";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../services/firebaseClient";
import type { JournalEntry } from "../types";

export default function JournalScreen() {
  const [localEntries, setLocalEntries] = useState<JournalEntry[]>([]);
  const [caption, setCaption] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const { location } = useCurrentLocation();
  const { data: weather } = useCurrentWeather(location as any);

  const handlePickPhoto = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7
    });

    if (!res.canceled) {
      setPhotoUri(res.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!photoUri) {
      Alert.alert("Photo required", "Pick a photo first.");
      return;
    }

    const weatherSummary = weather
      ? `${Math.round(weather.main.temp)}°C • ${weather.weather[0].description}`
      : undefined;

    const locationSummary = location
      ? `Lat ${location.coords.latitude.toFixed(3)}, Lon ${location.coords.longitude.toFixed(3)}`
      : undefined;

    const entry: JournalEntry = {
      id: `${Date.now()}`,
      createdAt: Date.now(),
      photoUri,
      caption,
      weatherSummary,
      locationSummary
    };

    setLocalEntries((prev) => [entry, ...prev]);
    setCaption("");

    try {
      await addDoc(collection(db, "journalEntries"), {
        photoUri,
        caption,
        weatherSummary,
        locationSummary,
        createdAt: serverTimestamp()
      });
    } catch (err) {
      console.warn("Failed to persist journal entry:", err);
    }
  };

  return (
    <ScrollView className="flex-1 bg-slate-950" contentContainerStyle={{ paddingBottom: 32 }}>
      <View className="px-4 pt-12 pb-4">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-slate-100 text-2xl font-bold">Photo Journal</Text>
          <Link href="/" className="text-emerald-400">
            Back
          </Link>
        </View>

        <TouchableOpacity
          onPress={handlePickPhoto}
          className="bg-slate-900 rounded-2xl h-56 mb-4 items-center justify-center border border-dashed border-slate-700"
        >
          {photoUri ? (
            <Image source={{ uri: photoUri }} className="w-full h-full rounded-2xl" />
          ) : (
            <Text className="text-slate-400">Tap to choose a photo</Text>
          )}
        </TouchableOpacity>

        <TextInput
          value={caption}
          onChangeText={setCaption}
          placeholder="Add a caption…"
          placeholderTextColor="#94a3b8"
          multiline
          className="bg-slate-900 text-slate-100 rounded-2xl px-4 py-3 mb-3"
        />

        <TouchableOpacity
          onPress={handleSave}
          className="bg-emerald-500 rounded-xl py-3 items-center mb-6"
        >
          <Text className="text-slate-950 font-semibold">Save entry</Text>
        </TouchableOpacity>

        <Text className="text-slate-300 text-lg font-semibold mb-2">Timeline</Text>
        {localEntries.length === 0 ? (
          <Text className="text-slate-500">No entries yet. Capture a moment to get started.</Text>
        ) : (
          localEntries.map((entry) => (
            <View key={entry.id} className="bg-slate-900 rounded-2xl mb-3 overflow-hidden">
              <Image source={{ uri: entry.photoUri }} className="w-full h-52" />
              <View className="p-3">
                {entry.caption ? (
                  <Text className="text-slate-100 mb-1">{entry.caption}</Text>
                ) : null}
                {entry.weatherSummary && (
                  <Text className="text-slate-400 text-xs">Weather: {entry.weatherSummary}</Text>
                )}
                {entry.locationSummary && (
                  <Text className="text-slate-500 text-xs mt-1">
                    Location: {entry.locationSummary}
                  </Text>
                )}
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}
