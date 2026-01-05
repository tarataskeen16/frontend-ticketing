import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState("E-Wallet");

  const handlePay = () => {
    setLoading(true);

    setTimeout(() => {
      navigate("/invoice", {
        state: {
          event: "Music Festival",
          price: 150000,
          admin: 5000,
          total: 155000,
          method: method,
        },
      });
    }, 1500);
  };

  return (
    <section className="checkout-wrapper">
      <div className="checkout-card">
        <h2 className="checkout-title">Checkout</h2>
        <p className="checkout-subtitle">Konfirmasi pesanan tiket event</p>

        <div className="checkout-info">
          <div>
            <span>Event</span>
            <b>Music Festival</b>
          </div>

          <div>
            <span>Harga Tiket</span>
            <b>Rp 150.000</b>
          </div>

          <div>
            <span>Biaya Admin</span>
            <b>Rp 5.000</b>
          </div>

          <div className="checkout-total">
            <span>Total</span>
            <b>Rp 155.000</b>
          </div>
        </div>

        <div className="checkout-payment">
          <p>Metode Pembayaran</p>

          <label>
            <input
              type="radio"
              name="payment"
              checked={method === "Transfer Bank"}
              onChange={() => setMethod("Transfer Bank")}
            />
            Transfer Bank
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              checked={method === "E-Wallet"}
              onChange={() => setMethod("E-Wallet")}
            />
            E-Wallet (Dana / OVO / Gopay)
          </label>
        </div>

        <button
          className="checkout-button"
          onClick={handlePay}
          disabled={loading}
        >
          {loading ? "Memproses..." : "Bayar Sekarang"}
        </button>

        <small className="checkout-note">
          🔒 Pembayaran aman & terenkripsi
        </small>
      </div>
    </section>
  );
}
