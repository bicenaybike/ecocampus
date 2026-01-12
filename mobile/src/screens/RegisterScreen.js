import React, { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { apiFetch } from "../api";

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState("aybike");
  const [email, setEmail] = useState("aybike_mobil@test.com");
  const [password, setPassword] = useState("123456");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");

  async function onRegister() {
    setErr("");
    setOk("");
    try {
      await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ username, email, password }),
      });
      setOk("Kayıt başarılı. Giriş ekranına yönlendiriliyorsun.");
      setTimeout(() => navigation.navigate("Login"), 500);
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <View style={{ padding: 16, gap: 10 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Kayıt Ol</Text>

      <TextInput
        value={username}
        onChangeText={setUsername}
        placeholder="Kullanıcı adı"
        style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
      />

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
      {ok ? <Text style={{ color: "green" }}>{ok}</Text> : null}

      <Pressable onPress={onRegister} style={{ padding: 12, borderRadius: 8, borderWidth: 1 }}>
        <Text style={{ fontWeight: "600" }}>Kayıt Ol</Text>
      </Pressable>
    </View>
  );
}