"use client";
import React from "react";
import { AppHeader } from "./app-header";
import { WelcomeHeader } from "./dashboard/WelcomeHeader";
import { ContinueLearningSection } from "./dashboard/ContinueLearningSection";
import { AllDocumentsSection } from "./dashboard/AllDocumentsSection";
import { QuickActions } from "./dashboard/QuickActions";
import { ActivityOverview } from "./dashboard/ActivityOverview";
import { RecentNotes } from "./dashboard/RecentNotes";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export type Doc = {
  id: string;
  title: string;
  uploadedAt: string;
  progress: number;
  lastActivity?: string;
  thumb?: string;
};

export type Note = {
  id: string;
  snippet: string;
  sourceDocument: string;
  createdAt: string;
};

const initialDocs: Doc[] = [
  { 
    id: "1", 
    title: "Quantum Mechanics 101.pdf", 
    uploadedAt: "October 12, 2025", 
    progress: 75,
    lastActivity: "Reviewed Chapter 2 with AI Tutor"
  },
  { 
    id: "2", 
    title: "Linear Algebra Notes.pdf", 
    uploadedAt: "September 29, 2025", 
    progress: 45,
    lastActivity: "Completed practice problems"
  },
  { 
    id: "3", 
    title: "Neural Networks Primer.pdf", 
    uploadedAt: "August 10, 2025", 
    progress: 90,
    lastActivity: "Generated flashcards for final chapter"
  },
  { 
    id: "4", 
    title: "Cognitive Science Overview.pdf", 
    uploadedAt: "July 03, 2025", 
    progress: 60,
    lastActivity: "Took quiz on memory systems"
  },
  { 
    id: "5", 
    title: "Statistics Refresher.pdf", 
    uploadedAt: "June 18, 2025", 
    progress: 22,
    lastActivity: "Started hypothesis testing section"
  },
  { 
    id: "6", 
    title: "Quantum Field Theory.pdf", 
    uploadedAt: "May 02, 2025", 
    progress: 10,
    lastActivity: "Read introduction"
  },
];

const sampleNotes: Note[] = [
  {
    id: "1",
    snippet: "The second law of thermodynamics states that the total entropy of an isolated system can never decrease over time...",
    sourceDocument: "Quantum Mechanics 101.pdf",
    createdAt: "2 hours ago"
  },
  {
    id: "2", 
    snippet: "Matrix multiplication is not commutative, meaning AB ≠ BA in general. This property is crucial for understanding...",
    sourceDocument: "Linear Algebra Notes.pdf",
    createdAt: "1 day ago"
  },
  {
    id: "3",
    snippet: "Backpropagation algorithm works by computing gradients of the loss function with respect to each weight...",
    sourceDocument: "Neural Networks Primer.pdf", 
    createdAt: "3 days ago"
  },
  {
    id: "4",
    snippet: "Working memory has a limited capacity of approximately 7±2 items, as demonstrated by Miller's famous study...",
    sourceDocument: "Cognitive Science Overview.pdf",
    createdAt: "1 week ago"
  }
];

export const DashboardView: React.FC = () => {
  const [docs, setDocs] = React.useState<Doc[]>(initialDocs);
  const [notes] = React.useState<Note[]>(sampleNotes);
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  const fileRef = React.useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { user } = useAuth();

  const handleUpload = (file: File) => {
    const id = String(Date.now());
    const newDoc: Doc = {
      id,
      title: file.name || "New Upload.pdf",
      uploadedAt: new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "2-digit" }),
      progress: 0,
      lastActivity: "Just uploaded"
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

  const featuredDocs = docs.filter(doc => doc.progress > 0).slice(0, 3);

  return (
  <div className="min-h-screen bg-background dark:bg-slate-900">
  <AppHeader />

  {/* Hero Section */}
  <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
    <div className="container relative z-10">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          Welcome back, {user?.name || "User"}!
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Continue your learning journey with AI-powered study tools. Upload documents, generate flashcards, and track your progress.
        </p>

        {/* Prominent Upload Area */}
        <div className="mt-10">
          <div
            onClick={() => fileRef.current?.click()}
            className="mx-auto max-w-2xl cursor-pointer rounded-2xl border-2 border-dashed border-primary/50 bg-card/50 p-12 text-center shadow-lg backdrop-blur-sm transition-all hover:border-primary hover:bg-card/80 hover:shadow-xl"
          >
            <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 p-4">
              <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-foreground">Upload Your Study Material</h3>
            <p className="mt-2 text-muted-foreground">Drop PDF files here or click to browse. We'll help you learn smarter.</p>
            <button className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90">
              Choose Files
            </button>
          </div>
        </div>
      </div>
    </div>

    {/* Background decoration */}
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute left-[max(50%,25rem)] top-0 h-[64rem] w-[128rem] -translate-x-1/2 stroke-muted-foreground/20 [mask-image:radial-gradient(64rem_64rem_at_top,white,transparent)]">
        <defs>
          <pattern id="hero-pattern" width={200} height={200} x="50%" y={-1} patternUnits="userSpaceOnUse">
            <path d="M.5 200V.5H200" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" strokeWidth={0} fill="url(#hero-pattern)" />
      </div>
    </div>
  </section>

  <main className="container py-8">
  {/* Welcome Header */}
  <div className="mb-8">
  <WelcomeHeader userName={user?.name || "User"} />
  </div>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:gap-10">
          {/* Main Content Area - Left Side (wider column on large screens) */}
          <div className="space-y-8">
            <ContinueLearningSection 
              featuredDocs={featuredDocs}
              onDocumentClick={(docId) => router.push(`/workspace/${docId}`)}
            />
            
            <AllDocumentsSection
              docs={docs}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              onDocumentClick={(docId) => router.push(`/workspace/${docId}`)}
            />
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            <QuickActions 
              onUploadClick={() => fileRef.current?.click()}
              onCreateFlashcardsClick={() => router.push('/notes')}
            />
            
            <ActivityOverview />
            
            <RecentNotes notes={notes} />
          </div>
        </div>

        {/* Hidden file input */}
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
      </main>
    </div>
  );
};