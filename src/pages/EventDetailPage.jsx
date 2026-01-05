import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true); // trigger animasi saat page render
  }, []);

  // Dummy data (nanti ganti API)
  const events = {
    1: {
      title: "Cosmic Music Festival",
      date: "12 Oktober 2025",
      location: "Galaxy Arena, Jakarta",
      price: "Rp 350.000",
      description:
        "Cosmic Music Festival adalah event musik futuristik dengan konsep galaksi, menghadirkan DJ internasional, visual hologram, dan tata cahaya spektakuler yang membawa kamu ke pengalaman dunia fantasi.",
      rundown: [
        "16:00 - Open Gate",
        "17:00 - Local DJ Performance",
        "19:00 - Special Guest Star",
        "21:00 - Cosmic DJ Set",
        "23:00 - Event Closing",
      ],
    },
    2: {
      title: "Neon Night Run",
      date: "20 November 2025",
      location: "City Park, Bandung",
      price: "Rp 150.000",
      description:
        "Neon Night Run adalah event lari malam dengan konsep neon glow, musik DJ, dan berbagai zona hiburan yang memadukan olahraga dan entertainment.",
      rundown: [
        "18:00 - Registrasi Peserta",
        "19:00 - Pemanasan",
        "19:30 - Start Run",
        "21:00 - Neon Party",
      ],
    },
    3: {
      title: "Fantasy Tech Expo",
      date: "5 Desember 2025",
      location: "Tech Convention Center, Jakarta",
      price: "Rp 200.000",
      description:
        "Fantasy Tech Expo menghadirkan pameran teknologi masa depan seperti AI, VR, dan inovasi digital dari perusahaan global dan startup lokal.",
      rundown: [
        "10:00 - Open Gate",
        "11:00 - Keynote Speaker",
        "13:00 - VR & AI Showcase",
        "17:00 - Closing Expo",
      ],
    },
  };

  const event = events[id];

  if (!event) {
    return (
      <section className="event-detail">
        <h2>Event tidak ditemukan</h2>
        <button onClick={() => navigate("/")}>Kembali ke Home</button>
      </section>
    );
  }

  return (
    <section className="event-detail">
      {/* HEADER */}
      <div className={`event-header ${show ? "show" : "hidden"}`}>
        <h2>{event.title}</h2>
        <p>
          {event.date} • {event.location}
        </p>
      </div>

      {/* CONTENT */}
      <div className="event-content">
        <div className={`event-card ${show ? "show" : "hidden"}`}>
          <h3>Deskripsi Event</h3>
          <p>{event.description}</p>
        </div>

        <div className={`event-card ${show ? "show" : "hidden"}`}>
          <h3>Rundown Acara</h3>
          <ul>
            {event.rundown.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className={`event-card ${show ? "show" : "hidden"}`}>
          <h3>Harga Tiket</h3>
          <p className="price">{event.price}</p>
          <button onClick={() => navigate("/checkout")}>
            Beli Tiket Sekarang
          </button>
        </div>
      </div>
    </section>
  );
}
