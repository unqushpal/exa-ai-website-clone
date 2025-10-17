"use client";

import React, { useState } from 'react';
import LeftSidebar from './layout/LeftSidebar';
import TopNavigation from './layout/TopNavigation';
import PDFViewer from './pdf/PDFViewer';
import RightSidebar from './layout/RightSidebar';
import { v4 as uuidv4 } from 'uuid';
import { cn } from '@/lib/utils';

interface Highlight {
  id: string;
  text: string;
  color: 'yellow' | 'green' | 'blue' | 'pink';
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

interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface Note {
  id: string;
  text: string;
  highlightedText?: string;
  page: number;
  timestamp: Date;
}

interface StudyWorkspaceProps {
  documentUrl: string;
  documentTitle: string;
  lastModified?: Date;
}

export function StudyWorkspace({
  documentUrl,
  documentTitle,
  lastModified
}: StudyWorkspaceProps) {
  // Navigation items for mobile and tablet
  const navItems = [
    { icon: '📖', label: 'Read', mode: 'read' },
    { icon: '🤖', label: 'AI', mode: 'ai' },
    { icon: '📝', label: 'Quiz', mode: 'quiz' },
    { icon: '🔄', label: 'Revise', mode: 'revise' },
    { icon: '📚', label: 'My Library', mode: 'library' },
    { icon: '⚙️', label: 'Settings', mode: 'settings' },
  ];

  // State for active mode and tabs
  const [activeMode, setActiveMode] = useState<'read' | 'ai' | 'quiz' | 'revise' | 'library' | 'settings'>('read');
  const [activeTab, setActiveTab] = useState<'assistant' | 'notes' | 'comments' | 'similar'>('assistant');
  
  // Document state
  const [title, setTitle] = useState(documentTitle);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(1.0);
  const [viewMode, setViewMode] = useState<'single' | 'double'>('single');
  
  // UI state
  const [rightSidebarVisible, setRightSidebarVisible] = useState(true);
  
  // Content state
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);

  // Handlers
  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleZoomChange = (zoom: number) => {
    setZoomLevel(zoom);
  };

  const handleViewModeChange = (mode: 'single' | 'double') => {
    setViewMode(mode);
  };

  const handleToggleTools = () => {
    setRightSidebarVisible(!rightSidebarVisible);
  };

  const handleHighlight = (highlight: Omit<Highlight, 'id' | 'timestamp'>) => {
    const newHighlight: Highlight = {
      ...highlight,
      id: uuidv4(),
      timestamp: new Date()
    };
    setHighlights([...highlights, newHighlight]);
  };

  const handleHighlightUpdate = (id: string, updates: Partial<Highlight>) => {
    setHighlights(highlights.map(h =>
      h.id === id ? { ...h, ...updates } : h
    ));
  };

  const handleHighlightDelete = (id: string) => {
    setHighlights(highlights.filter(h => h.id !== id));
  };

  const handleSendMessage = (message: string) => {
    // Add user message
    const userMessage: ChatMessage = {
      id: uuidv4(),
      content: message,
      sender: 'user',
      timestamp: new Date()
    };
    setChatMessages([...chatMessages, userMessage]);
    
    // Simulate AI response (in a real app, this would call an API)
    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: uuidv4(),
        content: `This is a simulated response to: "${message}"`,
        sender: 'ai',
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  const handleAddNote = (note: Omit<Note, 'id' | 'timestamp'>) => {
    const newNote: Note = {
      ...note,
      id: uuidv4(),
      timestamp: new Date()
    };
    setNotes([...notes, newNote]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const handleExportNotes = (format: 'pdf' | 'md' | 'txt') => {
    console.log(`Exporting notes as ${format}`);
    // Implementation would depend on the export library used
  };

  // Handle navigation from left sidebar
  const handleModeChange = (mode: 'read' | 'ai' | 'quiz' | 'revise' | 'library' | 'settings') => {
    setActiveMode(mode);
    
    // Set appropriate tab when switching modes
    if (mode === 'ai' || mode === 'read') {
      setActiveTab('assistant');
    } else if (mode === 'quiz') {
      setActiveTab('assistant'); // Quiz will be implemented in assistant tab
    } else if (mode === 'revise') {
      setActiveTab('assistant'); // Revise will be implemented in assistant tab
    }
  };

  return (
    <div className="flex h-screen bg-[var(--color-pdf-bg)] overflow-hidden">
      {/* Desktop Layout (>1280px) */}
      <div className="hidden lg:flex">
        {/* Left Sidebar - Fixed width 60px */}
        <div className="fixed left-0 top-0 h-full z-10">
          <LeftSidebar
            activeMode={activeMode}
            onModeChange={handleModeChange}
          />
        </div>
        
        {/* Main Content Area */}
        <div className="flex flex-col flex-1 ml-[60px] w-full">
          {/* Top Navigation - Fixed height 56px */}
          <div className="h-[56px] border-b border-[var(--color-divider)] z-10">
            <TopNavigation
              documentTitle={title}
              totalPages={totalPages}
              currentPage={currentPage}
              lastModified={lastModified}
              onTitleChange={handleTitleChange}
              onPageChange={handlePageChange}
              onZoomChange={handleZoomChange}
              onToggleTools={handleToggleTools}
              onViewModeChange={handleViewModeChange}
              toolsVisible={rightSidebarVisible}
              viewMode={viewMode}
              zoomLevel={zoomLevel}
            />
          </div>
          
          {/* Content Area with PDF Viewer */}
          <div className="flex flex-1 relative bg-gray-50">
            <div className={`flex-1 overflow-auto ${rightSidebarVisible ? 'mr-[420px]' : ''}`}>
              <PDFViewer
                url={documentUrl}
                currentPage={currentPage}
                totalPages={totalPages}
                zoomLevel={zoomLevel}
                viewMode={viewMode}
                highlights={highlights}
                onPageChange={handlePageChange}
                onHighlight={handleHighlight}
                onHighlightUpdate={handleHighlightUpdate}
                onHighlightDelete={handleHighlightDelete}
              />
            </div>
            
            {/* Right Sidebar - Fixed width 420px */}
            <div className={`fixed right-0 top-[56px] bottom-0 w-[420px] bg-[var(--color-background)] border-l border-[var(--color-divider)] transition-transform duration-300 ease-in-out ${rightSidebarVisible ? 'translate-x-0' : 'translate-x-full'}`}>
              <RightSidebar
                isVisible={rightSidebarVisible}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                chatMessages={chatMessages}
                notes={notes}
                onSendMessage={handleSendMessage}
                onExportNotes={handleExportNotes}
                onDeleteNote={handleDeleteNote}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tablet Layout (768px - 1280px) */}
      <div className="flex lg:hidden">
        {/* Left Sidebar - Icons only */}
        <div className="fixed left-0 top-0 h-full w-[60px] bg-white border-r border-gray-200 z-10">
          <div className="flex flex-col items-center py-4">
            {/* Logo */}
            <div className="mb-8">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-lg">
                <span className="text-white font-bold text-sm">LS</span>
              </div>
            </div>
            
            {/* Navigation Icons */}
            <nav className="flex flex-col items-center space-y-6 w-full flex-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    handleModeChange(item.mode as 'read' | 'ai' | 'quiz' | 'revise' | 'library' | 'settings');
                  }}
                  className={cn(
                    "flex flex-col items-center justify-center w-full relative group transition-colors duration-200",
                    activeMode === item.mode ? "text-blue-600" : "text-gray-600 hover:text-gray-900"
                  )}
                >
                  {/* Active state blue highlight bar */}
                  {activeMode === item.mode && (
                    <div className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-r-sm" />
                  )}
                  
                  {/* Icon container */}
                  <div className={cn(
                    "flex items-center justify-center w-10 h-10 rounded-md transition-all duration-200",
                    activeMode === item.mode
                      ? "bg-blue-50 text-blue-600"
                      : "group-hover:bg-gray-100 text-gray-600"
                  )}>
                    <span className="text-xl">{item.icon}</span>
                  </div>
                </button>
              ))}
            </nav>
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex flex-col flex-1 ml-[60px] w-full">
          {/* Top Navigation - Fixed height 64px */}
          <div className="h-[64px] border-b border-gray-200 z-10">
            <TopNavigation
              documentTitle={title}
              totalPages={totalPages}
              currentPage={currentPage}
              lastModified={lastModified}
              onTitleChange={handleTitleChange}
              onPageChange={handlePageChange}
              onZoomChange={handleZoomChange}
              onToggleTools={handleToggleTools}
              onViewModeChange={handleViewModeChange}
              toolsVisible={rightSidebarVisible}
              viewMode={viewMode}
              zoomLevel={zoomLevel}
            />
          </div>
          
          {/* Content Area with PDF Viewer */}
          <div className="flex flex-1 relative bg-gray-50">
            <div className="flex-1 overflow-auto">
              <PDFViewer
                url={documentUrl}
                currentPage={currentPage}
                totalPages={totalPages}
                zoomLevel={zoomLevel}
                viewMode={viewMode}
                highlights={highlights}
                onPageChange={handlePageChange}
                onHighlight={handleHighlight}
                onHighlightUpdate={handleHighlightUpdate}
                onHighlightDelete={handleHighlightDelete}
              />
            </div>
            
            {/* Right Sidebar - Overlay from right */}
            <div className={`fixed right-0 top-[64px] bottom-0 w-[400px] bg-white border-l border-gray-200 transition-transform duration-300 ease-in-out z-20 ${rightSidebarVisible ? 'translate-x-0' : 'translate-x-full'}`}>
              <RightSidebar
                isVisible={rightSidebarVisible}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                chatMessages={chatMessages}
                notes={notes}
                onSendMessage={handleSendMessage}
                onExportNotes={handleExportNotes}
                onDeleteNote={handleDeleteNote}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout (<768px) */}
      <div className="flex md:hidden flex-col h-full">
        {/* Bottom Navigation Bar */}
        <div className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 z-10">
          <div className="flex items-center justify-around h-full">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  handleModeChange(item.mode as 'read' | 'ai' | 'quiz' | 'revise' | 'library' | 'settings');
                }}
                className={cn(
                  "flex flex-col items-center justify-center w-16 h-full transition-colors duration-200",
                  activeMode === item.mode ? "text-blue-600" : "text-gray-600 hover:text-gray-900"
                )}
              >
                {/* Active state blue highlight bar */}
                {activeMode === item.mode && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-blue-600" />
                )}
                
                {/* Icon */}
                <span className="text-xl mb-1">{item.icon}</span>
                <span className="text-xs">{item.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex flex-col flex-1 pb-16"> {/* Bottom padding for nav bar */}
          {/* Top Navigation - Fixed height 56px */}
          <div className="h-[56px] border-b border-[var(--color-divider)] z-10">
            <TopNavigation
              documentTitle={title}
              totalPages={totalPages}
              currentPage={currentPage}
              lastModified={lastModified}
              onTitleChange={handleTitleChange}
              onPageChange={handlePageChange}
              onZoomChange={handleZoomChange}
              onToggleTools={handleToggleTools}
              onViewModeChange={handleViewModeChange}
              toolsVisible={rightSidebarVisible}
              viewMode={viewMode}
              zoomLevel={zoomLevel}
            />
          </div>
          
          {/* Content Area with PDF Viewer - Full screen */}
          <div className="flex flex-1 relative bg-gray-50">
            <div className="flex-1 overflow-auto">
              <PDFViewer
                url={documentUrl}
                currentPage={currentPage}
                totalPages={totalPages}
                zoomLevel={zoomLevel}
                viewMode={viewMode}
                highlights={highlights}
                onPageChange={handlePageChange}
                onHighlight={handleHighlight}
                onHighlightUpdate={handleHighlightUpdate}
                onHighlightDelete={handleHighlightDelete}
              />
            </div>
            
            {/* Right Sidebar - Full screen overlay */}
            <div className={`fixed inset-0 bg-[var(--color-background)] z-30 transition-transform duration-300 ease-in-out ${rightSidebarVisible ? 'translate-x-0' : 'translate-x-full'}`}>
              <div className="h-full flex flex-col">
                {/* Back button */}
                <div className="p-4 border-b border-gray-200">
                  <button
                    onClick={() => setRightSidebarVisible(false)}
                    className="flex items-center text-blue-600"
                  >
                    <span className="mr-2">←</span>
                    Back
                  </button>
                </div>
                
                {/* Right Sidebar content */}
                <div className="flex-1 overflow-hidden">
                  <RightSidebar
                    isVisible={rightSidebarVisible}
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    chatMessages={chatMessages}
                    notes={notes}
                    onSendMessage={handleSendMessage}
                    onExportNotes={handleExportNotes}
                    onDeleteNote={handleDeleteNote}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudyWorkspace;