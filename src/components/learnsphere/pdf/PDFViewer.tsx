import React, { useState, useRef, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Set up the worker for PDF.js
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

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

interface PDFViewerProps {
  url: string;
  currentPage: number;
  totalPages: number;
  zoomLevel: number;
  viewMode: 'single' | 'double';
  highlights: Highlight[];
  onPageChange: (page: number) => void;
  onHighlight: (highlight: Omit<Highlight, 'id' | 'timestamp'>) => void;
  onHighlightUpdate: (id: string, updates: Partial<Highlight>) => void;
  onHighlightDelete: (id: string) => void;
}

export function PDFViewer({
  url,
  currentPage,
  totalPages,
  zoomLevel,
  viewMode,
  highlights,
  onPageChange,
  onHighlight,
  onHighlightUpdate,
  onHighlightDelete
}: PDFViewerProps) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [selectedText, setSelectedText] = useState<string | null>(null);
  const [showHighlightToolbar, setShowHighlightToolbar] = useState(false);
  const [toolbarPosition, setToolbarPosition] = useState({ top: 0, left: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  
  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) {
      setSelectedText(null);
      setShowHighlightToolbar(false);
      return;
    }

    const text = selection.toString().trim();
    if (!text) {
      setSelectedText(null);
      setShowHighlightToolbar(false);
      return;
    }

    setSelectedText(text);
    
    // Position the toolbar above the selection
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    const containerRect = containerRef.current?.getBoundingClientRect() || { top: 0, left: 0 };
    
    setToolbarPosition({
      top: rect.top - containerRect.top - 40, // Position above the selection
      left: rect.left + rect.width / 2 - 100 // Center the toolbar
    });
    
    setShowHighlightToolbar(true);
  };

  const handleHighlight = (color: 'yellow' | 'green' | 'blue' | 'pink') => {
    if (!selectedText) return;
    
    const selection = window.getSelection();
    if (!selection) return;
    
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    
    // Create a new highlight
    onHighlight({
      text: selectedText,
      color,
      page: currentPage,
      position: {
        boundingRect: {
          x1: rect.left,
          y1: rect.top,
          x2: rect.right,
          y2: rect.bottom,
          width: rect.width,
          height: rect.height
        }
      }
    });
    
    // Clear selection and hide toolbar
    window.getSelection()?.removeAllRanges();
    setSelectedText(null);
    setShowHighlightToolbar(false);
  };

  const handleExplain = () => {
    if (!selectedText) return;
    // Implement explain functionality
    console.log('Explain:', selectedText);
    // Clear selection and hide toolbar
    window.getSelection()?.removeAllRanges();
    setSelectedText(null);
    setShowHighlightToolbar(false);
  };

  const handleAskQuestion = () => {
    if (!selectedText) return;
    // Implement ask question functionality
    console.log('Ask Question about:', selectedText);
    // Clear selection and hide toolbar
    window.getSelection()?.removeAllRanges();
    setSelectedText(null);
    setShowHighlightToolbar(false);
  };

  const handleSaveToNotes = () => {
    if (!selectedText) return;
    // Implement save to notes functionality
    console.log('Save to Notes:', selectedText);
    // Clear selection and hide toolbar
    window.getSelection()?.removeAllRanges();
    setSelectedText(null);
    setShowHighlightToolbar(false);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Only handle shortcuts when not typing in input fields
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (event.key) {
        case 'ArrowLeft':
        case 'PageUp':
          event.preventDefault();
          if (currentPage > 1) {
            onPageChange(currentPage - 1);
          }
          break;
        case 'ArrowRight':
        case 'PageDown':
          event.preventDefault();
          if (currentPage < (numPages || 0)) {
            onPageChange(currentPage + 1);
          }
          break;
        case 'Home':
          event.preventDefault();
          onPageChange(1);
          break;
        case 'End':
          event.preventDefault();
          onPageChange(numPages || 1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, numPages, onPageChange]);

  const renderHighlights = (pageNumber: number) => {
    const pageHighlights = highlights.filter(h => h.page === pageNumber);
    
    return pageHighlights.map(highlight => (
      <div
        key={highlight.id}
        className={cn(
          "absolute pointer-events-none",
          highlight.color === 'yellow' && "bg-[var(--color-highlight-yellow)]",
          highlight.color === 'green' && "bg-[var(--color-highlight-green)]",
          highlight.color === 'blue' && "bg-[var(--color-highlight-blue)]",
          highlight.color === 'pink' && "bg-[var(--color-highlight-pink)]",
          "opacity-40"
        )}
        style={{
          left: `${highlight.position.boundingRect.x1}px`,
          top: `${highlight.position.boundingRect.y1}px`,
          width: `${highlight.position.boundingRect.width}px`,
          height: `${highlight.position.boundingRect.height}px`
        }}
      />
    ));
  };

  const renderPages = () => {
    const pages = [];
    const pagesToRender = viewMode === 'single' ? 1 : 2;
    const startPage = viewMode === 'single' ? currentPage : currentPage % 2 === 0 ? currentPage - 1 : currentPage;
    
    for (let i = 0; i < pagesToRender; i++) {
      const pageNumber = startPage + i;
      if (pageNumber <= (numPages || 0)) {
        pages.push(
          <div key={pageNumber} className="relative mb-8">
            <div className="shadow-[var(--color-shadow-lg)] rounded-lg overflow-hidden bg-[var(--color-pdf-container)] border border-[var(--color-border)]">
              <Page
                pageNumber={pageNumber}
                scale={zoomLevel}
                renderTextLayer={true}
                renderAnnotationLayer={true}
                onLoadSuccess={() => console.log(`Page ${pageNumber} loaded`)}
                className="bg-[var(--color-pdf-container)]"
              />
            </div>
            {renderHighlights(pageNumber)}
          </div>
        );
      }
    }
    
    return pages;
  };

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center bg-[var(--color-pdf-bg)] min-h-screen p-8 overflow-auto scroll-smooth"
      onMouseUp={handleTextSelection}
    >
      {/* Highlight Toolbar */}
      {showHighlightToolbar && selectedText && (
        <div
          className="absolute z-50 bg-[var(--color-surface)] rounded-lg shadow-[var(--color-shadow-md)] p-2 flex items-center space-x-2 border border-[var(--color-border)]"
          style={{ top: `${toolbarPosition.top}px`, left: `${toolbarPosition.left}px` }}
        >
          <div className="flex space-x-1">
            <button
              onClick={() => handleHighlight('yellow')}
              className="w-6 h-6 rounded-full bg-[var(--color-highlight-yellow)] hover:bg-opacity-70"
            />
            <button
              onClick={() => handleHighlight('green')}
              className="w-6 h-6 rounded-full bg-[var(--color-highlight-green)] hover:bg-opacity-70"
            />
            <button
              onClick={() => handleHighlight('blue')}
              className="w-6 h-6 rounded-full bg-[var(--color-highlight-blue)] hover:bg-opacity-70"
            />
            <button
              onClick={() => handleHighlight('pink')}
              className="w-6 h-6 rounded-full bg-[var(--color-highlight-pink)] hover:bg-opacity-70"
            />
          </div>
          <div className="h-6 w-px bg-[var(--color-border)]" />
          <button
            onClick={handleExplain}
            className="text-xs px-2 py-1 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded text-[var(--color-text-primary)]"
          >
            Explain
          </button>
          <button
            onClick={handleAskQuestion}
            className="text-xs px-2 py-1 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded text-[var(--color-text-primary)]"
          >
            Ask Question
          </button>
          <button
            onClick={handleSaveToNotes}
            className="text-xs px-2 py-1 bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded text-[var(--color-text-primary)]"
          >
            Save to Notes
          </button>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="fixed left-[60px] top-1/2 transform -translate-y-1/2">
        <Button
          variant="ghost"
          size="icon"
          className="bg-[var(--color-surface)]/80 hover:bg-[var(--color-surface)] shadow-[var(--color-shadow-md)] rounded-full h-10 w-10 border border-[var(--color-border)]"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
      </div>
      
      <div className="fixed right-[400px] top-1/2 transform -translate-y-1/2">
        <Button
          variant="ghost"
          size="icon"
          className="bg-[var(--color-surface)]/80 hover:bg-[var(--color-surface)] shadow-[var(--color-shadow-md)] rounded-full h-10 w-10 border border-[var(--color-border)]"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= (numPages || 0)}
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>

      {/* PDF Document */}
      <Document
        file={url}
        onLoadSuccess={onDocumentLoadSuccess}
        className="flex flex-col items-center"
      >
        <div className={cn(
          "flex",
          viewMode === 'single' ? "flex-col" : "flex-row space-x-4"
        )}>
          {renderPages()}
        </div>
      </Document>
    </div>
  );
}

export default PDFViewer;