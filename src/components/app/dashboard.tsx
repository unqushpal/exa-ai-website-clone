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
    <div className="min-h-screen bg-white">
      <AppHeader onSearch={(q) => console.log("search:", q)} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section with Upload Button */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
          <WelcomeHeader userName={user?.name || "User"} />
          <button
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white font-semibold py-3 px-6 rounded-lg transition-transform hover:scale-105 duration-200 ease-in-out"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            Upload PDF
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area - Left Side (2/3 width on large screens) */}
          <div className="lg:col-span-2 space-y-8">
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

          {/* Right Sidebar (1/3 width on large screens) */}
          <div className="lg:col-span-1 space-y-6">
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