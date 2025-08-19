"use client";

import { useState, useEffect } from "react";

type Event = {
  id: number;
  name: string;
  date: string;
};

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [search, setSearch] = useState("");

  // ✅ Bonus: load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("events");
    if (saved) setEvents(JSON.parse(saved));
  }, []);

  // ✅ Bonus: save to localStorage
  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const addEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !date) return;

    const newEvent: Event = {
      id: Date.now(),
      name,
      date,
    };
    setEvents([...events, newEvent]);
    setName("");
    setDate("");
  };

  const deleteEvent = (id: number) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  const filteredEvents = events.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">📅 Event Manager</h1>

      {/* Form */}
      <form onSubmit={addEvent} className="space-y-4 mb-6">
        <input
          type="text"
          placeholder="Event Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full p-2 border rounded"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full p-2 border rounded"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded w-full"
        >
          Add Event
        </button>
      </form>

      {/* Search */}
      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />

      {/* List */}
      <ul className="space-y-2">
        {filteredEvents.map((event) => (
          <li
            key={event.id}
            className="flex justify-between items-center p-2 border rounded"
          >
            <span>
              {event.name} – {event.date}
            </span>
            <button
              onClick={() => deleteEvent(event.id)}
              className="text-red-500 hover:text-red-700"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
