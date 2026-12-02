'use client';

import { getSessionId } from "@/lib/session";
import { useState } from "react";

// optional bug (APIs call see schemas.py)
export default function AddToCartButton({ productId }: { productId: number }) {
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async () => {
    setLoading(true);
    const sessionId = getSessionId();

    try {
      // Panggil API FastAPI melalui browser (pakai localhost/127.0.0.1)
      const res = await fetch(`http://127.0.0.1:8000/cart/${sessionId}`, {
        method: "POST",
        headers: { "Content-type" : "Application.json" },
        body: JSON.stringify({ product_id: productId, quantity: 1 }),
      });

      if (res.ok) {
        alert("Berhasil masuk ke keranjang!");
      } else {
        alert("Gagal menambahkan barang.");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={loading}
      className="w-full mt-4 bg-black text-white text-xs tracking-widest uppercase py-3 hover:bg-gray-800 transition-colors disabled:bg-gray-400"
    >
      {loading ? "Menambahkan..." : "Add to Cart"}
    </button>
  );
}