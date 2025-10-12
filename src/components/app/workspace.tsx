"use client";
import React from "react";
import { AppHeader } from "./app-header";
import { BookOpen, MessageCircle, Lightbulb, PenTool, Notebook, ChevronRight } from "lucide-react";

const tabs = [
  { id: "read", label: "Read & Chat", icon: BookOpen },
  { id: "tutor", label: "AI Tutor", icon: Lightbulb },
  { id: "quiz", label: "Quiz Me", icon: PenTool },
  { id: "revise", label: "Revise & Explain", icon: MessageCircle },
  { id: "notes", label: "My Notes", icon: Notebook },
] as const;

type TabId = typeof tabs[number]["id"];

export const Workspace: React.FC<{ docId: string }>= ({ docId }) => {
  const [active, setActive] = React.useState<TabId>("read");
  const [messages, setMessages] = React.useState<{ role: "user" | "ai"; content: string }[]>([]);
  const [input, setInput] = React.useState("");
  const [notes, setNotes] = React.useState<string[]>([]);

  const send = (text: string) => {
    const content = text.trim() || input.trim();
    if (!content) return;
    setMessages((m) => [...m, { role: "user", content }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "ai",
          content:
            "Here is a helpful explanation with key points and a concise summary. (Dummy response)",
        },
      ]);
    }, 400);
  };

  const highlightText =
    "Quantum superposition allows particles to be in multiple states simultaneously until measured.";

  return (
    <div className="min-h-screen bg-white">
      <AppHeader onSearch={() => {}} />
      <div className="container grid grid-cols-[56px_1fr] gap-4 py-6">
        {/* Sidebar */}
        <nav className="sticky top-20 flex h-[calc(100dvh-120px)] flex-col items-center gap-2 rounded-2xl border bg-white p-2 shadow-sm">
          {tabs.map((t) => {
            const Icon = t.icon;
            const activeCls = active === t.id ? "bg-[var(--color-off-white)]" : "hover:bg-[var(--color-off-white)]";
            return (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`flex w-full flex-col items-center gap-1 rounded-xl px-2 py-3 text-xs ${activeCls}`}
                title={t.label}
              >
                <Icon className="h-5 w-5" />
                <span className="hidden xl:block">{t.label.split(" ")[0]}</span>
              </button>
            );
          })}
        </nav>

        {/* Main area */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
          {active === "read" && (
            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Document #{docId}</h2>
                <button
                  onClick={() => send(`Explain this section: ${highlightText}`)}
                  className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm hover:bg-[var(--color-off-white)]"
                >
                  Explain highlighted <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              {/* PDF viewer placeholder */}
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-lg border bg-[var(--color-off-white)] p-4">
                  <p className="select-none text-sm leading-7">
                    {highlightText}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      className="rounded-md bg-[var(--color-primary)] px-3 py-1.5 text-xs font-semibold text-white"
                      onClick={() => send(`Explain this section: ${highlightText}`)}
                    >
                      Explain
                    </button>
                    <button
                      className="rounded-md border px-3 py-1.5 text-xs hover:bg-[var(--color-off-white)]"
                      onClick={() => send(`Question: Why does measurement collapse the state?`)}
                    >
                      Ask a Question
                    </button>
                    <button
                      className="rounded-md border px-3 py-1.5 text-xs hover:bg-[var(--color-off-white)]"
                      onClick={() => setNotes((n) => [highlightText, ...n])}
                    >
                      Save to Notes
                    </button>
                  </div>
                </div>
                <div className="rounded-lg border bg-[var(--color-off-white)] p-4">
                  <div className="h-64 w-full rounded-md bg-white" />
                </div>
              </div>
            </div>
          )}

          {active === "tutor" && (
            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold">AI Tutor: Document #{docId}</h2>
              <details className="rounded-lg border">
                <summary className="cursor-pointer list-none rounded-lg bg-[var(--color-off-white)] px-4 py-3 font-medium">
                  Module 1: Understanding Superposition <span className="ml-2 text-xs text-[var(--color-light-gray)]">40% complete</span>
                </summary>
                <div className="space-y-4 p-4">
                  <p className="text-sm text-[var(--color-dark-gray)]">
                    Concept: Superposition is the principle that a quantum system can exist in multiple states simultaneously until it is observed.
                  </p>
                  <div className="rounded-md border-l-4 border-[var(--color-primary)] bg-[var(--color-off-white)] p-3 text-sm">
                    Socratic Question: If an electron can be in two places at once, what does a measurement actually tell us about its prior state?
                  </div>
                  <textarea className="min-h-24 w-full rounded-md border p-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-primary)]" placeholder="Type your answer here..." />
                  <button className="rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white">Submit Answer</button>
                </div>
              </details>
            </div>
          )}

          {active === "quiz" && (
            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <QuizView />
            </div>
          )}

          {active === "revise" && (
            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <ReviseView />
            </div>
          )}

          {active === "notes" && (
            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold">My Notes</h2>
              {notes.length === 0 ? (
                <p className="text-sm text-[var(--color-light-gray)]">No notes yet. Save highlights from Read & Chat.</p>
              ) : (
                <ul className="space-y-3">
                  {notes.map((n, i) => (
                    <li key={i} className="rounded-md border p-3 text-sm">{n}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Right Chat Sidebar */}
          <aside className="rounded-2xl border bg-white p-4 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold">AI Chat</h3>
            <div className="mb-3 h-[420px] overflow-y-auto rounded-md border p-3 text-sm">
              {messages.length === 0 ? (
                <p className="text-[var(--color-light-gray)]">Ask anything about the document...</p>
              ) : (
                <div className="space-y-3">
                  {messages.map((m, idx) => (
                    <div key={idx} className={`${m.role === "user" ? "text-right" : "text-left"}`}>
                      <span className={`inline-block max-w-[85%] rounded-md px-3 py-2 ${
                        m.role === "user"
                          ? "bg-[var(--color-primary)] text-white"
                          : "bg-[var(--color-off-white)]"
                      }`}>
                        {m.content}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send("")}
                placeholder="Type a message..."
                className="flex-1 rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />
              <button
                onClick={() => send("")}
                className="rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white"
              >
                Send
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

const QuizView: React.FC = () => {
  const [state, setState] = React.useState<"config" | "run" | "result">("config");
  const [idx, setIdx] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const questions = [
    { q: "What is superposition?", a: ["A single state", "Multiple states at once", "A measurement", "An energy level"], c: 1 },
    { q: "What collapses a quantum state?", a: ["Time", "Temperature", "Measurement", "Gravity"], c: 2 },
    { q: "What experiment demonstrates superposition?", a: ["Double-slit", "Photoelectric", "Rutherford", "Michelson-Morley"], c: 0 },
  ];
  const total = questions.length;
  const [choice, setChoice] = React.useState<number | null>(null);

  if (state === "config") {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Generate a New Quiz</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">Number of Questions</label>
            <select className="w-full rounded-md border px-3 py-2">
              <option>10</option>
              <option>20</option>
              <option>50</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Topics</label>
            <div className="space-y-2 rounded-md border p-3 text-sm">
              <label className="flex items-center gap-2"><input type="checkbox"/> Chapter 1: Introduction</label>
              <label className="flex items-center gap-2"><input type="checkbox"/> Chapter 2: Core Concepts</label>
              <label className="flex items-center gap-2"><input type="checkbox"/> Chapter 3: Experiments</label>
            </div>
          </div>
        </div>
        <button className="rounded-md bg-[var(--color-primary)] px-4 py-2 font-semibold text-white" onClick={() => setState("run")}>Start Quiz</button>
      </div>
    );
  }

  if (state === "run") {
    const q = questions[idx];
    return (
      <div className="space-y-4">
        <div className="text-sm text-[var(--color-light-gray)]">Question {idx + 1} of {total}</div>
        <h4 className="text-base font-semibold">{q.q}</h4>
        <div className="space-y-2">
          {q.a.map((ans, i) => (
            <label key={i} className="flex items-center gap-2 rounded-md border p-2 text-sm">
              <input type="radio" name="q" checked={choice === i} onChange={() => setChoice(i)} /> {ans}
            </label>
          ))}
        </div>
        <button
          className="rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          disabled={choice === null}
          onClick={() => {
            if (choice === q.c) setScore((s) => s + 1);
            if (idx + 1 < total) {
              setIdx((i) => i + 1);
              setChoice(null);
            } else {
              setState("result");
            }
          }}
        >
          Next Question
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Results</h3>
      <div className="text-sm">Score: {score}/{total}</div>
      <div className="space-y-3">
        {[
          { q: "What is superposition?", your: "Multiple states at once", correct: "Multiple states at once", ok: true },
          { q: "What collapses a quantum state?", your: "Measurement", correct: "Measurement", ok: true },
          { q: "What experiment demonstrates superposition?", your: "Double-slit", correct: "Double-slit", ok: true },
        ].map((r, i) => (
          <div key={i} className="rounded-md border p-3 text-sm">
            <div className="font-medium">{r.q}</div>
            <div className={`${r.ok ? "text-green-600" : "text-red-600"}`}>Your answer: {r.your}</div>
            {!r.ok && <div>Correct: {r.correct}</div>}
          </div>
        ))}
      </div>
      <button className="rounded-md border px-4 py-2 text-sm" onClick={() => {
        setState("config");
        setIdx(0);
        setScore(0);
        setChoice(null);
      }}>Retake Quiz</button>
    </div>
  );
};

const ReviseView: React.FC = () => {
  const [sel, setSel] = React.useState("");
  const [text, setText] = React.useState("");
  const [shown, setShown] = React.useState(false);
  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium">Select a concept to explain</label>
        <select className="w-full rounded-md border px-3 py-2" value={sel} onChange={(e) => setSel(e.target.value)}>
          <option value="">Choose a topic</option>
          <option>Superposition</option>
          <option>Entanglement</option>
          <option>Wavefunction Collapse</option>
        </select>
      </div>
      <textarea
        className="min-h-40 w-full rounded-md border p-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
        placeholder="Explain the concept in your own words..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white" onClick={() => setShown(true)}>Get Feedback</button>
      {shown && (
        <div className="space-y-3 rounded-md border p-3 text-sm">
          <div className="font-semibold">What you got right</div>
          <ul className="list-disc pl-5 text-[var(--color-dark-gray)]">
            <li>Identified the core concept accurately.</li>
            <li>Provided a clear example.</li>
          </ul>
          <div className="font-semibold">Areas to improve</div>
          <ul className="list-disc pl-5 text-[var(--color-dark-gray)]">
            <li>Clarify the role of measurement.</li>
            <li>Address limitations and assumptions.</li>
          </ul>
          <div className="font-semibold">Key Points You Missed</div>
          <ul className="list-disc pl-5 text-[var(--color-dark-gray)]">
            <li>Mathematical representation of states.</li>
            <li>Experimental evidence variations.</li>
          </ul>
        </div>
      )}
    </div>
  );
};