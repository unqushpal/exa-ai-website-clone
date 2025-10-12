"use client";
import React from "react";
import { AppHeader } from "./app-header";
import { Upload, FileText, Calendar, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

export type Doc = {
  id: string;
  title: string;
  uploadedAt: string;
  progress: number;
  thumb?: string;
};

const initialDocs: Doc[] = [
  { id: "1", title: "Quantum Mechanics 101.pdf", uploadedAt: "October 12, 2025", progress: 75 },
  { id: "2", title: "Linear Algebra Notes.pdf", uploadedAt: "September 29, 2025", progress: 45 },
  { id: "3", title: "Neural Networks Primer.pdf", uploadedAt: "August 10, 2025", progress: 90 },
  { id: "4", title: "Cognitive Science Overview.pdf", uploadedAt: "July 03, 2025", progress: 60 },
  { id: "5", title: "Statistics Refresher.pdf", uploadedAt: "June 18, 2025", progress: 22 },
  { id: "6", title: "Quantum Field Theory.pdf", uploadedAt: "May 02, 2025", progress: 10 },
];

export const DashboardView: React.FC = () => {
  const [docs, setDocs] = React.useState<Doc[]>(initialDocs);
  const fileRef = React.useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleUpload = (file: File) => {
    const id = String(Date.now());
    const newDoc: Doc = {
      id,
      title: file.name || "New Upload.pdf",
      uploadedAt: new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "2-digit" }),
      progress: 0,
    };
    setDocs((d) => [newDoc, ...d]);
    // Simulate upload/progress
    let p = 0;
    const iv = setInterval(() => {
      p += Math.floor(Math.random() * 20) + 10;
      setDocs((cur) =>
        cur.map((doc) => (doc.id === id ? { ...doc, progress: Math.min(100, p) } : doc))
      );
      if (p >= 100) clearInterval(iv);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-white">
      <AppHeader onSearch={(q) => console.log("search:", q)} />
      <main className="container py-8">
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-3 font-semibold text-white shadow transition hover:shadow-lg"
          >
            <Upload className="h-5 w-5" /> Upload New PDF
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleUpload(f);
            }}
          />
        </div>

        <h2 className="mb-4 text-2xl font-semibold">My Documents</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {docs.map((doc) => (
            <button
              key={doc.id}
              onClick={() => router.push(`/workspace/${doc.id}`)}
              className="group rounded-2xl border bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="mb-3 h-36 w-full rounded-lg bg-[var(--color-off-white)]" />
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 text-sm text-[var(--color-light-gray)]">
                    <FileText className="h-4 w-4" />
                    <span className="truncate">{doc.title}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-[var(--color-light-gray)]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Uploaded {doc.uploadedAt}</span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
              </div>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[var(--color-off-white)]">
                <div
                  className="h-full rounded-full bg-[var(--color-primary)] transition-all"
                  style={{ width: `${doc.progress}%` }}
                />
              </div>
              <div className="mt-1 text-right text-xs text-[var(--color-light-gray)]">{doc.progress}%</div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};