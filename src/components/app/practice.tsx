"use client";
import React from "react";
import { useRouter } from "next/navigation";

export const PracticeView: React.FC<{ deckId: string }>= ({ deckId }) => {
  const router = useRouter();
  const cards = [
    { front: "Define superposition.", back: "A quantum system exists in multiple states simultaneously until measurement." },
    { front: "Experiment showing superposition?", back: "The double-slit experiment." },
    { front: "What collapses state?", back: "Measurement (observation)." },
  ];
  const [i, setI] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);

  const next = () => {
    setFlipped(false);
    setI((cur) => (cur + 1) % cards.length);
  };

  const card = cards[i];

  return (
    <div className="min-h-screen bg-white">
      <div className="container py-6">
        <div className="mb-4 flex items-center justify-between">
          <button className="rounded-md border px-3 py-1.5 text-sm" onClick={() => router.back()}>Back</button>
          <div className="text-sm text-[var(--color-light-gray)]">Deck {deckId} — {i + 1}/{cards.length}</div>
        </div>
        <div className="mx-auto max-w-2xl">
          <div className="relative h-80 w-full cursor-pointer rounded-2xl border bg-white shadow-sm transition hover:shadow-md" onClick={() => setFlipped((f) => !f)}>
            <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-lg font-semibold">
              {flipped ? card.back : card.front}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-center gap-3">
            <button className="rounded-md border px-4 py-2 text-sm" onClick={() => setFlipped((f) => !f)}>
              {flipped ? "Show Front" : "Flip Card"}
            </button>
          </div>
          {flipped && (
            <div className="mt-4 flex items-center justify-center gap-3">
              <button className="rounded-md bg-yellow-500 px-4 py-2 text-sm font-semibold text-white" onClick={next}>Needs Review</button>
              <button className="rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white" onClick={next}>I Knew It</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};