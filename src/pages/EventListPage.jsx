import React from "react";
import { useNavigate } from "react-router-dom";

export default function EventListPage() {
  const navigate = useNavigate();

  const events = [
    {
      id: 1,
      title: "Cosmic Music Festival",
      image: "https://images.unsplash.com/photo-1518972559570-7cc1309f3229",
      description:
        "Festival musik futuristik dengan teknologi visual galaksi, artis ternama, dan tata panggung spektakuler.",
    },
    {
      id: 2,
      title: "Neon Night Run",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      description:
        "Lari malam dengan konsep neon glow, hiburan DJ, dan pengalaman olahraga yang berbeda.",
    },
    {
      id: 3,
      title: "Fantasy Tech Expo",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      description:
        "Pameran teknologi masa depan, AI, VR, dan inovasi digital terkini.",
    },
  ];

  return (
    <section className="container">
      <div className="title">
        <h2>Daftar Event</h2>
        <p>Pilih event favoritmu dan lihat detailnya.</p>
      </div>

      <div className="grid">
        {events.map((event) => (
          <div className="card" key={event.id}>
            {/* IMAGE */}
            <img src={event.image} alt={event.title} className="event-image" />

            <div className="card-body">
              <h3>{event.title}</h3>
              <p>{event.description}</p>

              <button onClick={() => navigate(`/event/${event.id}`)}>
                Detail Event
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
