import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { Link } from "expo-router";
import { auth } from "../services/firebaseClient";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "firebase/auth";

export default function ProfileScreen() {
  const [email, setEmail] = useState("demo@example.com");
  const [password, setPassword] = useState("password123");
  const [mode, setMode] = useState<"login" | "register">("login");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setUserEmail(user?.email ?? null);
    });
    return unsub;
  }, []);

  const handleSubmit = async () => {
    setMsg(null);
    try {
      if (mode === "login") {
        await signInWithEmailAndPassword(auth, email, password);
        setMsg("Logged in!");
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        setMsg("Account created & logged in!");
      }
    } catch (err: any) {
      setMsg(err?.message ?? "Auth error");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setMsg("Signed out");
  };

  return (
    <ScrollView className="flex-1 bg-slate-950" contentContainerStyle={{ paddingBottom: 32 }}>
      <View className="px-4 pt-12 pb-4">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-slate-100 text-2xl font-bold">Profile & Settings</Text>
          <Link href="/" className="text-emerald-400">
            Back
          </Link>
        </View>

        {userEmail ? (
          <View className="bg-slate-900 rounded-2xl p-4 mb-4">
            <Text className="text-slate-300 mb-1">Signed in as</Text>
            <Text className="text-slate-100 font-semibold mb-3">{userEmail}</Text>
            <TouchableOpacity
              onPress={handleLogout}
              className="bg-slate-800 rounded-xl py-2 items-center"
            >
              <Text className="text-slate-100 font-semibold">Sign out</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="bg-slate-900 rounded-2xl p-4 mb-4">
            <View className="flex-row mb-3">
              <TouchableOpacity
                onPress={() => setMode("login")}
                className={`flex-1 py-2 rounded-xl mr-1 ${
                  mode === "login" ? "bg-emerald-500" : "bg-slate-800"
                }`}
              >
                <Text
                  className={`text-center font-semibold ${
                    mode === "login" ? "text-slate-950" : "text-slate-100"
                  }`}
                >
                  Login
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setMode("register")}
                className={`flex-1 py-2 rounded-xl ml-1 ${
                  mode === "register" ? "bg-emerald-500" : "bg-slate-800"
                }`}
              >
                <Text
                  className={`text-center font-semibold ${
                    mode === "register" ? "text-slate-950" : "text-slate-100"
                  }`}
                >
                  Register
                </Text>
              </TouchableOpacity>
            </View>

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor="#94a3b8"
              keyboardType="email-address"
              autoCapitalize="none"
              className="bg-slate-800 rounded-xl px-3 py-2 mb-2 text-slate-100"
            />
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor="#94a3b8"
              secureTextEntry
              className="bg-slate-800 rounded-xl px-3 py-2 mb-3 text-slate-100"
            />

            <TouchableOpacity
              onPress={handleSubmit}
              className="bg-emerald-500 rounded-xl py-3 items-center"
            >
              <Text className="text-slate-950 font-semibold">
                {mode === "login" ? "Login" : "Create account"}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {msg && <Text className="text-slate-300 mt-2">{msg}</Text>}

        <View className="mt-6">
          <Text className="text-slate-300 font-semibold mb-1">Notes</Text>
          <Text className="text-slate-500 text-sm">
            This screen demonstrates basic Firebase Auth integration. In a real app you would add
            profile editing, password reset, and stronger validation.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
