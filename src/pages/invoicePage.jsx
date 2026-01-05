import { useLocation, useNavigate } from "react-router-dom";


export default function invoicePage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // kalau user akses langsung tanpa bayar
  if (!state) {
    return (
      <section className="checkout-wrapper">
        <div className="checkout-card">
          <h2>Nota tidak ditemukan</h2>
          <button
            className="checkout-button"
            onClick={() => navigate("/")}
          >
            Kembali ke Home
          </button>
        </div>
      </section>
    );
  }

  const { event, price, admin, total, method } = state;

  return (
    <section className="checkout-wrapper">
      <div className="checkout-card">
        <h2 className="checkout-title">Nota Pembayaran</h2>
        <p className="checkout-subtitle">Pembayaran berhasil 🎉</p>

        <div className="checkout-info">
          <div>
            <span>Event</span>
            <b>{event}</b>
          </div>

          <div>
            <span>Harga Tiket</span>
            <b>Rp {price.toLocaleString()}</b>
          </div>

          <div>
            <span>Biaya Admin</span>
            <b>Rp {admin.toLocaleString()}</b>
          </div>

          <div className="checkout-total">
            <span>Total</span>
            <b>Rp {total.toLocaleString()}</b>
          </div>

          <div>
            <span>Metode</span>
            <b>{method}</b>
          </div>
        </div>

        <button
          className="checkout-button"
          onClick={() => navigate("/")}
        >
          Kembali ke Home
        </button>

        <small className="checkout-note">
          Terima kasih telah membeli tiket 🙏
        </small>
      </div>
    </section>
  );
}
