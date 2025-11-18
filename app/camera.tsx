import React, { useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView, Platform } from "react-native";
import { Link } from "expo-router";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { BarCodeScanningResult } from "expo-camera";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [qrResult, setQrResult] = useState<string | null>(null);
  const cameraRef = useRef<CameraView | null>(null);

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const handleTakePhoto = async () => {
    if (!cameraRef.current) return;
    const photo = await cameraRef.current.takePictureAsync();
    setPhotoUri(photo.uri);
  };

  const handlePickFromGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7
    });

    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handleQrScanned = (result: BarCodeScanningResult) => {
    setQrResult(result.data);
  };

  if (!permission?.granted) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center px-6">
        <Text className="text-slate-100 text-lg font-semibold mb-2">Camera permission needed</Text>
        <Text className="text-slate-400 text-center mb-4">
          We use the camera to take photos for the journal and to scan QR codes.
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          className="bg-emerald-500 rounded-xl px-4 py-2"
        >
          <Text className="text-slate-950 font-semibold">Grant permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-slate-950" contentContainerStyle={{ paddingBottom: 32 }}>
      <View className="px-4 pt-12 pb-4">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-slate-100 text-2xl font-bold">Camera & QR</Text>
          <Link href="/" className="text-emerald-400">
            Back
          </Link>
        </View>

        {Platform.OS !== "web" ? (
          <CameraView
            ref={cameraRef}
            className="w-full h-72 rounded-2xl overflow-hidden mb-4"
            facing="back"
            barcodeScannerSettings={{
              barcodeTypes: ["qr"]
            }}
            onBarcodeScanned={handleQrScanned}
          />
        ) : (
          <View className="w-full h-72 rounded-2xl overflow-hidden mb-4 bg-slate-900 items-center justify-center">
            <Text className="text-slate-400 text-center px-4">
              Web camera access can be limited in some browsers. Try the Expo Go app on mobile for
              full camera and QR support.
            </Text>
          </View>
        )}

        <View className="flex-row space-x-3 mb-4">
          <TouchableOpacity
            onPress={handleTakePhoto}
            className="flex-1 bg-emerald-500 rounded-xl py-3 items-center"
          >
            <Text className="text-slate-950 font-semibold">Take Photo</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handlePickFromGallery}
            className="flex-1 bg-slate-800 rounded-xl py-3 items-center"
          >
            <Text className="text-slate-100 font-semibold">From Gallery</Text>
          </TouchableOpacity>
        </View>

        {photoUri && (
          <View className="mb-4">
            <Text className="text-slate-300 mb-2 font-semibold">Preview</Text>
            <Image source={{ uri: photoUri }} className="w-full h-64 rounded-2xl" />
          </View>
        )}

        <View className="bg-slate-900 rounded-2xl p-4">
          <Text className="text-slate-300 font-semibold mb-1">QR Result</Text>
          <Text className="text-slate-400">
            {qrResult ?? "Point the camera at a QR code to see the decoded data here."}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
