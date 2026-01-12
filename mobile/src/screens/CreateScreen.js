import React, { useContext, useEffect, useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { apiFetch } from "../api";
import { AuthContext } from "../context/AuthContext";

export default function CreateScreen({ navigation }) {
  const { token } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("0");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("https://picsum.photos/200");
  const [categoryId, setCategoryId] = useState("1");

  const [categories, setCategories] = useState([]);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const cats = await apiFetch("/api/categories");
        setCategories(cats);
        if (cats?.length) setCategoryId(String(cats[0].id));
      } catch (e) {
        setErr(e.message);
      }
    })();
  }, []);

  async function onCreate() {
    setErr("");
    setOk("");
    try {
      await apiFetch(
        "/api/products",
        {
          method: "POST",
          body: JSON.stringify({
            title,
            price: Number(price),
            description,
            image_url: imageUrl,
            category_id: Number(categoryId),
          }),
        },
        token
      );
      setOk("İlan eklendi! Listeye dönüyorsun.");
      setTimeout(() => navigation.navigate("Home"), 600);
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <View style={{ padding: 16, gap: 10 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Yeni İlan</Text>

      <TextInput value={title} onChangeText={setTitle} placeholder="Başlık"
        style={{ borderWidth: 1, padding: 10, borderRadius: 8 }} />

      <TextInput value={price} onChangeText={setPrice} placeholder="Fiyat (0 ise Bağış)"
        keyboardType="numeric" style={{ borderWidth: 1, padding: 10, borderRadius: 8 }} />

      <Text style={{ opacity: 0.7 }}>
        Kategoriler: {categories.map((c) => `${c.id}:${c.name}`).join(" | ")}
      </Text>

      <TextInput value={categoryId} onChangeText={setCategoryId} placeholder="Kategori ID"
        style={{ borderWidth: 1, padding: 10, borderRadius: 8 }} />

      <TextInput value={imageUrl} onChangeText={setImageUrl} placeholder="Resim URL"
        style={{ borderWidth: 1, padding: 10, borderRadius: 8 }} />

      <TextInput value={description} onChangeText={setDescription} placeholder="Açıklama"
        multiline style={{ borderWidth: 1, padding: 10, borderRadius: 8, minHeight: 80 }} />

      {err ? <Text style={{ color: "crimson" }}>{err}</Text> : null}
      {ok ? <Text style={{ color: "green" }}>{ok}</Text> : null}

      <Pressable onPress={onCreate} style={{ padding: 12, borderRadius: 8, borderWidth: 1 }}>
        <Text style={{ fontWeight: "600" }}>İlanı Yayınla</Text>
      </Pressable>
    </View>
  );
}