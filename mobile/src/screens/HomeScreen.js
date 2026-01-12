import React, { useContext, useEffect, useState } from "react";
import { View, Text, FlatList, Pressable, Image, RefreshControl, Alert } from "react-native";
import { apiFetch } from "../api";
import { AuthContext } from "../context/AuthContext";

export default function HomeScreen({ navigation }) {
  const { token, user, signOut } = useContext(AuthContext);

  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  async function load() {
    setErr("");
    setRefreshing(true);
    try {
      const data = await apiFetch("/api/products"); 
      setItems(data);
    } catch (e) {
      setErr(e.message);
    } finally {
      setRefreshing(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onDelete(id) {
    if (!token) return;

    Alert.alert(
      "Sil",
      "Bu ilan silinsin mi?",
      [
        { text: "Vazgeç", style: "cancel" },
        {
          text: "Sil",
          style: "destructive",
          onPress: async () => {
            try {
              await apiFetch(`/api/products/${id}`, { method: "DELETE" }, token);
              await load();
            } catch (e) {
              setErr(e.message);
            }
          },
        },
      ],
      { cancelable: true }
    );
  }

  return (
    <View style={{ flex: 1, padding: 12, gap: 8 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <Text style={{ fontSize: 22, fontWeight: "700" }}>Ürünler</Text>

        <View style={{ flexDirection: "row", gap: 10 }}>
          {token ? (
            <>
              <Pressable
                onPress={() => navigation.navigate("Create")}
                style={{ padding: 10, borderWidth: 1, borderRadius: 8 }}
              >
                <Text>+ İlan</Text>
              </Pressable>

              <Pressable
                onPress={signOut}
                style={{ padding: 10, borderWidth: 1, borderRadius: 8 }}
              >
                <Text>Çıkış</Text>
              </Pressable>
            </>
          ) : (
            <>
              <Pressable
                onPress={() => navigation.navigate("Login")}
                style={{ padding: 10, borderWidth: 1, borderRadius: 8 }}
              >
                <Text>Giriş</Text>
              </Pressable>

              <Pressable
                onPress={() => navigation.navigate("Register")}
                style={{ padding: 10, borderWidth: 1, borderRadius: 8 }}
              >
                <Text>Kayıt</Text>
              </Pressable>
            </>
          )}
        </View>
      </View>

      {!token ? (
        <Text style={{ opacity: 0.75 }}>
          Giriş yapmadan ürünleri görebilirsin. İlan vermek için giriş gerekir.
        </Text>
      ) : null}

      {err ? <Text style={{ color: "crimson" }}>{err}</Text> : null}

      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} />}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate("Detail", { id: item.id })}
            style={{
              borderWidth: 1,
              borderRadius: 12,
              padding: 12,
              marginBottom: 10,
              flexDirection: "row",
              gap: 12,
            }}
          >
            {item.image_url ? (
              <Image
                source={{ uri: item.image_url }}
                style={{ width: 80, height: 80, borderRadius: 10 }}
              />
            ) : (
              <View
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 10,
                  borderWidth: 1,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text>Yok</Text>
              </View>
            )}

            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ fontWeight: "700" }}>{item.title}</Text>

              <Text style={{ opacity: 0.8 }}>
                {Number(item.price) === 0 ? "Bağış" : `${item.price} TL`}
              </Text>

              <Text style={{ opacity: 0.7 }}>{item.category_name ?? ""}</Text>

             
              <Text style={{ opacity: 0.7 }}>
                Satıcı: {item.seller_username ?? item.username ?? "-"}
                {(item.seller_email ?? item.email) ? ` • ${item.seller_email ?? item.email}` : ""}
              </Text>

              
              {token && user?.id === item.user_id ? (
                <Pressable
                  onPress={() => onDelete(item.id)}
                  style={{ marginTop: 6, padding: 8, borderWidth: 1, borderRadius: 8 }}
                >
                  <Text>Sil</Text>
                </Pressable>
              ) : null}
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}