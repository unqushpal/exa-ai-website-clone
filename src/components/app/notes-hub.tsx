"use client";
import React from "react";

export const NotesHub: React.FC = () => {
  const [tab, setTab] = React.useState<"notes" | "decks">("notes");
  const [checked, setChecked] = React.useState<Record<number, boolean>>({});
  const notes = Array.from({ length: 8 }).map((_, i) => ({
    id: i + 1,
    quote: "\"The wavefunction describes the probabilities of outcomes\"",
    note: "Measurement collapses the superposition into an eigenstate.",
    source: "Quantum Mechanics 101.pdf",
  }));
  const decks = [
    { id: "d1", title: "Quantum Mechanics - Chapter 2", count: 25 },
    { id: "d2", title: "Linear Algebra - Matrices", count: 18 },
  ];

  const selectedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b bg-white/80 backdrop-blur">
        <div className="container flex items-center justify-between py-4">
          <h1 className="text-xl font-semibold">My Study Hub</h1>
          <div className="flex gap-6 text-sm">
            <button
              className={`pb-2 ${tab === "notes" ? "border-b-2 border-[var(--color-primary)] font-semibold" : "text-[var(--color-light-gray)]"}`}
              onClick={() => setTab("notes")}
            >
              My Notes
            </button>
            <button
              className={`pb-2 ${tab === "decks" ? "border-b-2 border-[var(--color-primary)] font-semibold" : "text-[var(--color-light-gray)]"}`}
              onClick={() => setTab("decks")}
            >
              Flashcard Decks
            </button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        {tab === "notes" ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <select className="rounded-md border px-3 py-2 text-sm">
                <option>All documents</option>
                <option>Quantum Mechanics 101.pdf</option>
                <option>Linear Algebra Notes.pdf</option>
              </select>
              <button
                disabled={selectedCount === 0}
                className="rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                Create Flashcard Deck
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {notes.map((n) => (
                <label key={n.id} className="relative rounded-xl border bg-white p-4 shadow-sm">
                  <input
                    type="checkbox"
                    className="absolute right-3 top-3 h-4 w-4"
                    checked={!!checked[n.id]}
                    onChange={(e) => setChecked((c) => ({ ...c, [n.id]: e.target.checked }))}
                  />
                  <blockquote className="text-sm text-[var(--color-dark-gray)]">{n.quote}</blockquote>
                  <p className="mt-2 text-sm">{n.note}</p>
                  <div className="mt-3 inline-block rounded-full bg-[var(--color-off-white)] px-3 py-1 text-xs text-[var(--color-light-gray)]">
                    {n.source}
                  </div>
                </label>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {decks.map((d) => (
              <a
                key={d.id}
                href={`/practice/${d.id}`}
                className="block rounded-xl border bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="text-lg font-semibold">{d.title}</div>
                <div className="mt-1 text-sm text-[var(--color-light-gray)]">{d.count} Cards</div>
                <button className="mt-4 rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white">Practice</button>
              </a>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};