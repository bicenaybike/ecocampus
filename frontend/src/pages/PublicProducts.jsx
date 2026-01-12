import { useEffect, useState } from "react";
import { publicFetch, getToken, clearToken } from "../api";
import { Link } from "react-router-dom";

export default function PublicProducts() {
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  const token = getToken();

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setErr("");
        setLoading(true);

        const data = await publicFetch("/api/products");
        console.log("PRODUCTS (PublicProducts):", data);

        if (alive) setItems(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("PublicProducts fetch error:", e);
        if (alive) setErr(e.message || "Fetch error");
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <h2 style={{ margin: 0 }}>Ürünler</h2>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {token ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <button
                className="secondary"
                onClick={() => {
                  clearToken();
                  window.location.href = "/";
                }}
              >
                Çıkış
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Giriş</Link>
              <Link to="/register">Kayıt Ol</Link>
            </>
          )}
        </div>
      </div>

      {/* ✅ Debug bar */}
      <div style={{ marginTop: 10, opacity: 0.8 }}>
        {loading ? "Yükleniyor..." : `Gelen ürün sayısı: ${items.length}`}
      </div>

      {err && (
        <div style={{ color: "crimson", marginTop: 10 }}>
          Hata: {err}
          <div style={{ marginTop: 6, opacity: 0.9 }}>
            Kontrol: API <code>http://localhost:5000/api/products</code>
          </div>
        </div>
      )}

      <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
        {!loading &&
          !err &&
          items.map((p) => (
            <div key={p.id} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
                <b>{p.title}</b>
                <span style={{ opacity: 0.85 }}>
                  {Number(p.price) === 0 ? "Bağış" : `${p.price} TL`}
                </span>
              </div>

              <div style={{ opacity: 0.75 }}>
                Kategori: {p.category_name ?? "-"} • ID: {p.id}
              </div>

              <div style={{ opacity: 0.75 }}>
                Satıcı: <b>{p.seller_username ?? p.username ?? "-"}</b>
                {(p.seller_email ?? p.email) ? ` • ${p.seller_email ?? p.email}` : ""}{" "}
                • <i>İletişim için giriş yap</i>
              </div>

              {p.image_url ? (
                <img
                  src={p.image_url}
                  alt=""
                  style={{ width: 180, height: 180, objectFit: "cover", borderRadius: 10 }}
                  onError={(e) => {
                    e.currentTarget.src = "https://placehold.co/180x180/png?text=No+Image";
                  }}
                />
              ) : null}

              <div style={{ opacity: 0.9 }}>{p.description || "Açıklama yok"}</div>
            </div>
          ))}

        {!loading && !err && items.length === 0 && (
          <div style={{ opacity: 0.8 }}>Henüz ilan yok (API boş array dönüyor).</div>
        )}
      </div>
    </div>
  );
}