import React from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  const events = [
    {
      id: 1,
      title: "Cosmic Music Festival",
      description:
        "Festival musik futuristik dengan teknologi visual galaksi, artis ternama, dan tata panggung spektakuler.",
    },
    {
      id: 2,
      title: "Neon Night Run",
      description:
        "Lari malam dengan konsep neon glow, hiburan DJ, dan pengalaman olahraga yang berbeda.",
    },
    {
      id: 3,
      title: "Fantasy Tech Expo",
      description:
        "Pameran teknologi masa depan, AI, VR, dan inovasi digital terkini.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <h2>Platform Tiket Event Dunia Fantasi</h2>
        <p>
          Galaxy Event adalah platform pemesanan tiket event modern dengan
          pengalaman visual futuristik dan animasi interaktif.
        </p>
        <button onClick={() => navigate("/event")}>Jelajahi Event</button>
      </section>

      {/* EVENT POPULER */}
      <section className="container" id="event">
        <div className="title">
          <h2>Event Populer</h2>
          <p>
            Temukan event pilihan terbaik dengan konsep unik dan pengalaman yang
            tidak terlupakan.
          </p>
        </div>

        <div className="grid">
          {events.map((event) => (
            <div className="card" key={event.id}>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <button onClick={() => navigate(`/event/${event.id}`)}>
                Detail Event
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FITUR */}
      <section className="container">
        <div className="title">
          <h2>Mengapa Memilih Kami?</h2>
          <p>
            Kami menghadirkan solusi pemesanan tiket dengan teknologi modern dan
            desain UI futuristik.
          </p>
        </div>

        <div className="features">
          <div className="feature">
            <h4>ReactJS Modern</h4>
            <p>
              Struktur komponen yang rapi, mudah dikembangkan, dan siap untuk
              skala besar.
            </p>
          </div>

          <div className="feature">
            <h4>Checkout Aman</h4>
            <p>Sistem pembayaran aman dengan proteksi autentikasi pengguna.</p>
          </div>

          <div className="feature">
            <h4>Responsive Design</h4>
            <p>
              Tampilan optimal di semua perangkat, dari mobile hingga desktop.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
