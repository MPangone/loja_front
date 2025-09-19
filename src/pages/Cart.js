import { useEffect, useState } from "react";
import api from "../api";
import { getTeamImage } from "../utils/getTeamImage";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const userId = 1;

  const loadCart = async () => {
    const res = await api.get(`/cart/${userId}`);
    setCart(res.data);
  };

  useEffect(() => {
    loadCart();
  }, []);

  if (!cart) return <p>Carregando carrinho...</p>;

  const updateQuantity = async (productId, quantity) => {
    await api.put(`/cart/update/${userId}/${productId}`, quantity, {
      headers: { "Content-Type": "application/json" }
    });
    loadCart();
  };

  const removeItem = async (productId) => {
    await api.delete(`/cart/remove/${userId}/${productId}`);
    loadCart();
  };

  const finalizeOrder = async () => {
    const orderPayload = {
      userId,
      items: cart.items
    };
    await api.post("/orders", orderPayload);
    alert("Pedido criado! Vá em Pagamento para finalizar.");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Seu Carrinho</h1>
      {cart.items.length === 0 ? (
        <p style={{ textAlign: "center" }}>Carrinho vazio</p>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.items.map((item, idx) => {
              const img = getTeamImage(item.team);
              return (
                <li 
                  key={idx} 
                  style={{ 
                    display: "flex", 
                    alignItems: "center", 
                    gap: "1.5rem", 
                    marginBottom: "1.5rem", 
                    fontSize: "1.1rem" 
                  }}
                >
                  {img && (
                    <img 
                      src={img} 
                      alt={item.team} 
                      style={{ width: "100px", height: "100px", objectFit: "contain" }} 
                    />
                  )}
                  <div>
                    <strong>{item.productName}</strong> ({item.team}) [{item.size}]  
                    <br />
                    {item.quantity}x R$ {item.price.toFixed(2)} = <b>R$ {(item.price * item.quantity).toFixed(2)}</b>
                    <div style={{ marginTop: "0.5rem" }}>
                      <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}> + </button>
                      <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}> - </button>
                      <button onClick={() => removeItem(item.productId)}>Remover</button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <button 
              onClick={finalizeOrder}
              style={{ padding: "0.8rem 1.5rem", fontSize: "1.1rem", cursor: "pointer" }}
            >
              Finalizar Pedido
            </button>
          </div>
        </>
      )}
    </div>
  );
}
