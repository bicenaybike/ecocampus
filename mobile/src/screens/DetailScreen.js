import React, { useEffect, useState } from "react";
import { View, Text, Image } from "react-native";
import { apiFetch } from "../api";

export default function DetailScreen({ route }) {
  const { id } = route.params;
  const [item, setItem] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await apiFetch(`/api/products/${id}`);
        setItem(data);
      } catch (e) {
        setErr(e.message);
      }
    })();
  }, [id]);

  if (err) return <View style={{ padding: 16 }}><Text style={{ color: "crimson" }}>{err}</Text></View>;
  if (!item) return <View style={{ padding: 16 }}><Text>Yükleniyor...</Text></View>;

  return (
    <View style={{ padding: 16, gap: 10 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>{item.title}</Text>
      <Text style={{ opacity: 0.85 }}>{Number(item.price) === 0 ? "Bağış" : `${item.price} TL`}</Text>
      <Text style={{ opacity: 0.75 }}>{item.category_name ?? ""}</Text>

      {item.image_url ? (
        <Image source={{ uri: item.image_url }} style={{ width: "100%", height: 220, borderRadius: 12 }} />
      ) : null}

      <Text style={{ fontWeight: "700", marginTop: 8 }}>Açıklama</Text>
      <Text style={{ opacity: 0.9 }}>{item.description || "Açıklama yok"}</Text>
    </View>
  );
}