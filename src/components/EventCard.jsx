import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition">
      <img
        src="https://source.unsplash.com/400x200/?concert"
        alt="event"
        className="rounded-t-lg"
      />

      <div className="p-4">
        <h2 className="text-lg font-semibold">{event.title}</h2>
        <p className="text-gray-500 text-sm mb-3">
          {event.date} • {event.location}
        </p>

        <Link
          to={`/event/${event.id}`}
          className="text-indigo-600 font-medium hover:underline"
        >
          Lihat Detail →
        </Link>
      </div>
    </div>
  );
}
