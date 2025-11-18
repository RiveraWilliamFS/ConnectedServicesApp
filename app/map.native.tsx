import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import MapView, { Marker, Region } from "react-native-maps";
import { useCurrentLocation } from "../services/locationService";
import { Link } from "expo-router";

export default function MapNativeScreen() {
  const { location, loading, error } = useCurrentLocation();
  const [region, setRegion] = React.useState<Region | null>(null);

  React.useEffect(() => {
    if (location && !region) {
      setRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01
      });
    }
  }, [location, region]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text style={styles.text}>Getting your location…</Text>
      </View>
    );
  }

  if (error || !location) {
    return (
      <View style={styles.center}>
        <Text style={[styles.text, { color: "#f97373" }]}>{error ?? "Location unavailable"}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {region && (
        <MapView
          style={StyleSheet.absoluteFill}
          initialRegion={region}
          showsUserLocation
          onRegionChangeComplete={setRegion}
        >
          <Marker coordinate={region} title="You" description="Your location" />
        </MapView>
      )}
      <View style={styles.header}>
        <Text style={styles.title}>Map</Text>
        <Link href="/" style={styles.link}>
          Back
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: {
    flex: 1,
    backgroundColor: "#020617",
    alignItems: "center",
    justifyContent: "center"
  },
  text: { color: "#e5e7eb", marginTop: 8 },
  header: {
    position: "absolute",
    top: 50,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(15,23,42,0.9)",
    padding: 10,
    borderRadius: 12,
    zIndex: 10
  },
  title: { color: "white", fontSize: 18, fontWeight: "bold" },
  link: { color: "#22c55e", fontWeight: "600" }
});
