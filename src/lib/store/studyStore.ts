import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

export type ActiveMode = 'read' | 'ai' | 'quiz' | 'revise' | 'library' | 'settings';
export type ActiveTab = 'assistant' | 'notes' | 'comments' | 'similar';
export type HighlightColor = 'yellow' | 'green' | 'blue' | 'pink';
export type ViewMode = 'single' | 'double';

export interface Highlight {
  id: string;
  text: string;
  color: HighlightColor;
  page: number;
  position: {
    boundingRect: {
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      width: number;
      height: number;
    };
  };
  timestamp: Date;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export interface Note {
  id: string;
  text: string;
  highlightedText?: string;
  page: number;
  timestamp: Date;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  userAnswer?: number;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  status: 'new' | 'learning' | 'known';
  lastReviewed?: Date;
  nextReview?: Date;
}

interface StudyStore {
  // Document state
  documentUrl: string;
  documentTitle: string;
  lastModified?: Date;
  currentPage: number;
  totalPages: number;
  zoomLevel: number;
  
  // UI state
  activeMode: ActiveMode;
  activeTab: ActiveTab;
  rightSidebarVisible: boolean;
  viewMode: ViewMode;
  
  // Content state
  highlights: Highlight[];
  chatMessages: ChatMessage[];
  notes: Note[];
  quizQuestions: QuizQuestion[];
  flashcards: Flashcard[];
  
  // Actions
  setDocumentUrl: (url: string) => void;
  setDocumentTitle: (title: string) => void;
  setCurrentPage: (page: number) => void;
  setTotalPages: (pages: number) => void;
  setZoomLevel: (zoom: number) => void;
  setActiveMode: (mode: ActiveMode) => void;
  setActiveTab: (tab: ActiveTab) => void;
  toggleRightSidebar: () => void;
  setViewMode: (mode: ViewMode) => void;
  
  // Content actions
  addHighlight: (highlight: Omit<Highlight, 'id' | 'timestamp'>) => void;
  updateHighlight: (id: string, updates: Partial<Highlight>) => void;
  deleteHighlight: (id: string) => void;
  
  sendMessage: (content: string) => void;
  simulateAIResponse: (content: string) => void;
  
  addNote: (note: Omit<Note, 'id' | 'timestamp'>) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  
  generateQuiz: () => void;
  answerQuizQuestion: (id: string, answer: number) => void;
  
  addFlashcard: (flashcard: Omit<Flashcard, 'id'>) => void;
  updateFlashcardStatus: (id: string, status: 'new' | 'learning' | 'known') => void;
}

export const useStudyStore = create<StudyStore>((set) => ({
  // Initial state
  documentUrl: '',
  documentTitle: 'Untitled Document',
  currentPage: 1,
  totalPages: 1,
  zoomLevel: 1.0,
  
  activeMode: 'read',
  activeTab: 'assistant',
  rightSidebarVisible: true,
  viewMode: 'single',
  
  highlights: [],
  chatMessages: [],
  notes: [],
  quizQuestions: [],
  flashcards: [],
  
  // Actions
  setDocumentUrl: (url) => set({ documentUrl: url }),
  setDocumentTitle: (title) => set({ documentTitle: title }),
  setCurrentPage: (page) => set({ currentPage: page }),
  setTotalPages: (pages) => set({ totalPages: pages }),
  setZoomLevel: (zoom) => set({ zoomLevel: zoom }),
  setActiveMode: (mode) => set({ activeMode: mode }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  toggleRightSidebar: () => set((state) => ({ rightSidebarVisible: !state.rightSidebarVisible })),
  setViewMode: (mode) => set({ viewMode: mode }),
  
  // Content actions
  addHighlight: (highlight) => set((state) => ({
    highlights: [...state.highlights, {
      ...highlight,
      id: uuidv4(),
      timestamp: new Date()
    }]
  })),
  
  updateHighlight: (id, updates) => set((state) => ({
    highlights: state.highlights.map(h => 
      h.id === id ? { ...h, ...updates } : h
    )
  })),
  
  deleteHighlight: (id) => set((state) => ({
    highlights: state.highlights.filter(h => h.id !== id)
  })),
  
  sendMessage: (content) => set((state) => {
    const userMessage: ChatMessage = {
      id: uuidv4(),
      content,
      sender: 'user',
      timestamp: new Date()
    };
    return { chatMessages: [...state.chatMessages, userMessage] };
  }),
  
  simulateAIResponse: (content) => set((state) => {
    const aiMessage: ChatMessage = {
      id: uuidv4(),
      content,
      sender: 'ai',
      timestamp: new Date()
    };
    return { chatMessages: [...state.chatMessages, aiMessage] };
  }),
  
  addNote: (note) => set((state) => ({
    notes: [...state.notes, {
      ...note,
      id: uuidv4(),
      timestamp: new Date()
    }]
  })),
  
  updateNote: (id, updates) => set((state) => ({
    notes: state.notes.map(n => 
      n.id === id ? { ...n, ...updates } : n
    )
  })),
  
  deleteNote: (id) => set((state) => ({
    notes: state.notes.filter(n => n.id !== id)
  })),
  
  generateQuiz: () => set((state) => {
    // In a real app, this would call an API to generate questions
    // For now, we'll just add some dummy questions
    const dummyQuestions: QuizQuestion[] = [
      {
        id: uuidv4(),
        question: 'Sample question 1?',
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 0
      },
      {
        id: uuidv4(),
        question: 'Sample question 2?',
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 1
      },
      {
        id: uuidv4(),
        question: 'Sample question 3?',
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 2
      }
    ];
    return { quizQuestions: dummyQuestions };
  }),
  
  answerQuizQuestion: (id, answer) => set((state) => ({
    quizQuestions: state.quizQuestions.map(q => 
      q.id === id ? { ...q, userAnswer: answer } : q
    )
  })),
  
  addFlashcard: (flashcard) => set((state) => ({
    flashcards: [...state.flashcards, {
      ...flashcard,
      id: uuidv4()
    }]
  })),
  
  updateFlashcardStatus: (id, status) => set((state) => ({
    flashcards: state.flashcards.map(f => 
      f.id === id ? { 
        ...f, 
        status, 
        lastReviewed: new Date(),
        nextReview: status === 'known' 
          ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days later
          : new Date(Date.now() + 1 * 24 * 60 * 60 * 1000) // 1 day later
      } : f
    )
  }))
}));