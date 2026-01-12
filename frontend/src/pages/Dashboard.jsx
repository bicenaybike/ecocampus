import { useEffect, useMemo, useRef, useState } from "react";
import { apiFetch, clearToken, decodeJwt, getToken } from "../api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const nav = useNavigate();
  const token = getToken();
  const payload = decodeJwt(token);

  const myUserId = payload?.id;
  const myEmail = payload?.email;

  const myListRef = useRef(null);

  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("https://picsum.photos/200"); 
  const [categoryId, setCategoryId] = useState(1);

  const myProducts = useMemo(
    () => allProducts.filter((p) => p.user_id === myUserId),
    [allProducts, myUserId]
  );

  async function load() {
    setErr("");
    setLoading(true);
    try {
      const [products, cats] = await Promise.all([
        apiFetch("/api/products"),
        apiFetch("/api/categories"),
      ]);

      setAllProducts(products);
      setCategories(cats);

      if (cats?.length && (!categoryId || Number(categoryId) === 0)) {
        setCategoryId(cats[0].id);
      }
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    
  }, []);

  function logout() {
    clearToken();
    nav("/login");
  }

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setPrice(0);
    setDescription("");
    setImageUrl("https://picsum.photos/200"); 
    setCategoryId(categories?.[0]?.id ?? 1);
  }

  function goToMyList() {
    if (myListRef.current) {
      myListRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function submitForm(e) {
    e.preventDefault();
    setErr("");

    const body = {
      title,
      price: Number(price),
      description,
      image_url: imageUrl, 
      category_id: Number(categoryId),
    };

    try {
      if (!title.trim()) throw new Error("Başlık (title) zorunlu");

      if (editingId) {
        await apiFetch(`/api/products/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(body),
        });
      } else {
        await apiFetch("/api/products", {
          method: "POST",
          body: JSON.stringify(body),
        });
      }

      resetForm();
      await load();
      goToMyList();
    } catch (e2) {
      setErr(e2.message);
    }
  }

  function onEdit(p) {
    setEditingId(p.id);
    setTitle(p.title || "");
    setPrice(p.price ?? 0);
    setDescription(p.description || "");
    setImageUrl(p.image_url || "https://picsum.photos/200"); 
    setCategoryId(p.category_id ?? (categories?.[0]?.id ?? 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function onDelete(id) {
    if (!confirm("Bu ilan silinsin mi?")) return;
    setErr("");
    try {
      await apiFetch(`/api/products/${id}`, { method: "DELETE" });
      await load();
      goToMyList();
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
        <div>
          <h2 style={{ marginBottom: 4 }}>Kontrol Paneli</h2>
          <div style={{ opacity: 0.75 }}>
            Kullanıcı Kimliği: <b>{myUserId ?? "?"}</b> • Kendi ilanların: <b>{myProducts.length}</b>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={load}>Yenile</button>
          <button className="secondary" onClick={logout}>Çıkış</button>
        </div>
      </div>

      <hr style={{ margin: "18px 0" }} />

      <div style={{ display: "grid", gap: 10 }}>
        <h3 style={{ margin: 0 }}>
          {editingId ? `İlan Güncelle (#${editingId})` : "Yeni İlan Ekle"}
        </h3>

        <form onSubmit={submitForm} style={{ display: "grid", gap: 10 }}>
          <div style={{ display: "grid", gap: 10, gridTemplateColumns: "2fr 1fr 1fr" }}>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Başlık (title)" />
            <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Fiyat (0 ise Bağış)" />

            <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
              {categories.length === 0 ? (
                <option value={1}>Kategori yok</option>
              ) : (
                categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))
              )}
            </select>
          </div>

       
          <div style={{ display: "grid", gap: 8 }}>
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Resim URL (https://...jpg/png)"
            />
            <img
              src={imageUrl}
              alt=""
              style={{ width: 140, height: 140, objectFit: "cover", borderRadius: 10 }}
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/140x140/png?text=No+Image";
              }}
            />
            <div style={{ opacity: 0.7, fontSize: 12 }}>
            </div>
          </div>

          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Açıklama" rows={3} />

          <div style={{ display: "flex", gap: 8 }}>
            <button type="submit">{editingId ? "Güncelle" : "Ekle"}</button>
            {editingId && (
              <button className="secondary" type="button" onClick={resetForm}>
                İptal
              </button>
            )}
            <button className="secondary" type="button" onClick={goToMyList}>
              Listeye Git
            </button>
          </div>
        </form>

        {err && <div style={{ color: "crimson", marginTop: 6 }}>{err}</div>}
      </div>

      <hr style={{ margin: "18px 0" }} />

      <h3 ref={myListRef} style={{ marginTop: 0 }}>Kendi İlanların</h3>

      {loading ? (
        <div>Yükleniyor...</div>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {myProducts.map((p) => (
            <div key={p.id} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "start" }}>
                <div style={{ display: "grid", gap: 6 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                    <strong style={{ fontSize: 16 }}>{p.title}</strong>

                    {Number(p.price) === 0 ? (
                      <span className="badge green">Bağış</span>
                    ) : (
                      <span style={{ opacity: 0.75 }}>{p.price} TL</span>
                    )}
                  </div>

                  <div style={{ opacity: 0.75 }}>
                    Kategori: {p.category_name ?? "-"} • İlan ID: {p.id}
                  </div>

                  <div style={{ opacity: 0.75 }}>
                    Satıcı: <b>{p.seller_username ?? "-"}</b>
                    {p.seller_email ? ` • ${p.seller_email}` : ""}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => onEdit(p)}>Düzenle</button>
                  <button className="danger" onClick={() => onDelete(p.id)}>Sil</button>
                </div>
              </div>

              <div style={{ display: "flex", gap: 14, alignItems: "start", flexWrap: "wrap" }}>
                {p.image_url ? (
                  <img
                    src={p.image_url}
                    alt=""
                    style={{ width: 180, height: 180, objectFit: "cover", borderRadius: 10 }}
                    onError={(e) => {
                      e.currentTarget.src = "https://placehold.co/180x180/png?text=No+Image";
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: 180,
                      height: 180,
                      borderRadius: 10,
                      background: "#e5e7eb",
                      display: "grid",
                      placeItems: "center",
                      color: "#6b7280",
                    }}
                  >
                    Görsel yok
                  </div>
                )}

                <div style={{ maxWidth: 700 }}>
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>Açıklama</div>
                  <div style={{ opacity: 0.9 }}>{p.description || "Açıklama eklenmemiş."}</div>
                </div>
              </div>
            </div>
          ))}

          {myProducts.length === 0 && (
            <div style={{ opacity: 0.8 }}>Henüz ilanın yok. Yukarıdan ekleyebilirsin.</div>
          )}
        </div>
      )}

      <hr style={{ margin: "18px 0" }} />

      <h3 style={{ marginTop: 0 }}>Tüm İlanlar (kontrol amaçlı)</h3>
      <div style={{ opacity: 0.8 }}>Toplam: {allProducts.length}</div>

      <hr style={{ margin: "18px 0" }} />
      <div style={{ opacity: 0.75, fontSize: 13 }}>
        Giriş yapılan hesap: <b>{myEmail ?? "-"}</b>
      </div>
    </div>
  );
}