import { useEffect, useState } from "react";
import api from "../api";
import { getTeamImage } from "../utils/getTeamImage";

export default function Home() {
  const [products, setProducts] = useState([]);
  const userId = 1;

  useEffect(() => {
    api.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = async (id) => {
    await api.post("/cart/add", {
      userId,
      productId: id,
      size: "M",
      quantity: 1
    });
    alert("Produto adicionado ao carrinho!");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Produtos</h1>
      <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", justifyContent: "center" }}>
        {products.map(p => {
          const img = getTeamImage(p.team);
          return (
            <div 
              key={p.id} 
              style={{ 
                border: "1px solid #ccc", 
                padding: "1.5rem", 
                borderRadius: "8px", 
                width: "260px",
                textAlign: "center",
                fontSize: "1.1rem"
              }}
            >
              {img && (
                <img 
                  src={img} 
                  alt={p.team} 
                  style={{ width: "100%", height: "200px", objectFit: "contain", marginBottom: "1rem" }} 
                />
              )}
              <h3>{p.name}</h3>
              <p><b>Time:</b> {p.team}</p>
              <p><b>Preço:</b> R$ {p.price.toFixed(2)}</p>
              <button 
                onClick={() => addToCart(p.id)} 
                style={{ marginTop: "0.5rem", padding: "0.7rem 1.2rem", fontSize: "1rem", cursor: "pointer" }}
              >
                Adicionar ao carrinho
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
