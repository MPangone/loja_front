import { useEffect, useState } from "react";
import api from "../api";
import { getTeamImage } from "../utils/getTeamImage";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const userId = 1;

  const loadOrders = async () => {
    const res = await api.get(`/orders/${userId}`);
    setOrders(res.data);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const payOrder = async (id) => {
    await api.post(`/orders/pay/${id}`);
    alert(`Pagamento do pedido #${id} aprovado (fake).`);
    loadOrders();
  };

  const removeOrder = async (id) => {
    await api.delete(`/orders/${id}`);
    loadOrders();
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Pagamento</h1>
      {orders.length === 0 ? (
        <p style={{ textAlign: "center" }}>Você não tem pedidos.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {orders.map(o => (
            <li key={o.id} style={{ marginBottom: "2rem", fontSize: "1.1rem" }}>
              <p><strong>Pedido #{o.id}</strong> - {o.items.length} itens</p>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {o.items.map((item, idx) => {
                  const img = getTeamImage(item.team);
                  return (
                    <li 
                      key={idx} 
                      style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "0.8rem" }}
                    >
                      {img && (
                        <img 
                          src={img} 
                          alt={item.team} 
                          style={{ width: "80px", height: "80px", objectFit: "contain" }} 
                        />
                      )}
                      <div>
                        {item.productName} ({item.team}) - {item.quantity}x R$ {item.price.toFixed(2)}  
                        = <b>R$ {(item.price * item.quantity).toFixed(2)}</b>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p><strong>Total do Pedido: R$ {o.total.toFixed(2)}</strong></p>
              <div style={{ marginTop: "0.5rem" }}>
                <button onClick={() => payOrder(o.id)} style={{ marginRight: "0.8rem" }}>Pagar</button>
                <button onClick={() => removeOrder(o.id)}>Remover</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
