import React, { useContext, useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { apiFetch } from "../api";
import { AuthContext } from "../context/AuthContext";

export default function LoginScreen({ navigation }) {
  const { signIn } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

async function onLogin() {
  setErr("");
  try {
    const data = await apiFetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    signIn(data.token);

   
    navigation.replace("Home");
  } catch (e) {
    setErr(e.message);
  }
}

  return (
    <View style={{ padding: 16, gap: 10 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Giriş</Text>

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        autoCapitalize="none"
        style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
      />

      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Şifre"
        secureTextEntry
        style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
      />

      {err ? <Text style={{ color: "crimson" }}>{err}</Text> : null}

      <Pressable onPress={onLogin} style={{ padding: 12, borderRadius: 8, borderWidth: 1 }}>
        <Text style={{ fontWeight: "600" }}>Giriş Yap</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("Register")}>
        <Text style={{ color: "#2563eb" }}>Hesabın yok mu? Kayıt ol</Text>
      </Pressable>
    </View>
  );
}