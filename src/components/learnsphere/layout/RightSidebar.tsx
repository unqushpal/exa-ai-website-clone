import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PaperclipIcon, SendIcon, ChevronDown, ChevronUp } from 'lucide-react';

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

interface RightSidebarProps {
  isVisible: boolean;
  activeTab?: 'assistant' | 'notes' | 'comments' | 'similar';
  onTabChange?: (tab: 'assistant' | 'notes' | 'comments' | 'similar') => void;
  chatMessages?: ChatMessage[];
  notes?: Note[];
  onSendMessage?: (message: string) => void;
  onExportNotes?: (format: 'pdf' | 'md' | 'txt') => void;
  onDeleteNote?: (id: string) => void;
}

export function RightSidebar({
  isVisible,
  activeTab = 'assistant',
  onTabChange,
  chatMessages = [],
  notes = [],
  onSendMessage,
  onExportNotes,
  onDeleteNote
}: RightSidebarProps) {
  const [message, setMessage] = useState('');
  const [showAdditionalResources, setShowAdditionalResources] = useState(false);
  const [searchNotes, setSearchNotes] = useState('');

  const handleSendMessage = () => {
    if (message.trim() && onSendMessage) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Group notes by page
  const groupedNotes = notes.reduce<Record<number, Note[]>>((acc, note) => {
    if (!acc[note.page]) {
      acc[note.page] = [];
    }
    acc[note.page].push(note);
    return acc;
  }, {});

  // Filter notes based on search
  const filteredNotes = searchNotes.trim() 
    ? notes.filter(note => 
        note.text.toLowerCase().includes(searchNotes.toLowerCase()) || 
        (note.highlightedText && note.highlightedText.toLowerCase().includes(searchNotes.toLowerCase()))
      )
    : notes;

  if (!isVisible) return null;

  return (
    <div className="fixed right-0 top-[64px] bottom-0 w-[400px] bg-[var(--color-surface)] border-l border-[var(--color-border)] flex flex-col">
      <Tabs 
        defaultValue={activeTab} 
        onValueChange={(value) => onTabChange?.(value as any)}
        className="flex flex-col h-full"
      >
        <TabsList className="grid grid-cols-4 p-0 h-12 border-b border-[var(--color-border)]">
          <TabsTrigger value="assistant" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[var(--color-primary)]">
            🤖 Assistant
          </TabsTrigger>
          <TabsTrigger value="notes" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[var(--color-primary)]">
            📝 My Notes
          </TabsTrigger>
          <TabsTrigger value="comments" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[var(--color-primary)]">
            💬 Comments
          </TabsTrigger>
          <TabsTrigger value="similar" className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-[var(--color-primary)]">
            🔗 Similar
          </TabsTrigger>
        </TabsList>

        {/* Assistant Tab */}
        <TabsContent value="assistant" className="flex-1 flex flex-col p-0 m-0">
          <div className="p-4 border-b border-[var(--color-border)]">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-[var(--color-accent)] rounded-full flex items-center justify-center">
                <span className="text-2xl">🤖</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="bg-[var(--color-accent)] p-3 rounded-lg border border-[var(--color-border)]">
                <h3 className="text-sm font-medium flex items-center">
                  <span className="mr-2">💬</span> Highlight & Ask
                </h3>
                <p className="text-xs text-[var(--color-text-tertiary)]">Select text to ask questions</p>
              </div>
              
              <div className="bg-[var(--color-accent)] p-3 rounded-lg border border-[var(--color-border)]">
                <h3 className="text-sm font-medium flex items-center">
                  <span className="mr-2">@</span> Add Context
                </h3>
                <p className="text-xs text-[var(--color-text-tertiary)]">Type @ for other papers</p>
              </div>
            </div>
            
            <div className="mt-3">
              <button
                className="text-sm text-[var(--color-primary)] flex items-center w-full justify-between"
                onClick={() => setShowAdditionalResources(!showAdditionalResources)}
              >
                <span>Additional Resources</span>
                {showAdditionalResources ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              
              {showAdditionalResources && (
                <div className="mt-2 space-y-2 text-xs text-[var(--color-text-tertiary)]">
                  <div className="flex items-center space-x-2">
                    <span>🔗</span>
                    <a href="#" className="hover:text-[var(--color-primary)]">GitHub Repository</a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>📚</span>
                    <a href="#" className="hover:text-[var(--color-primary)]">Citations</a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>📄</span>
                    <a href="#" className="hover:text-[var(--color-primary)]">Literature Reviews</a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>👥</span>
                    <a href="#" className="hover:text-[var(--color-primary)]">Community Discussions</a>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    msg.sender === 'user'
                      ? 'bg-[var(--color-primary)] text-white rounded-tr-none'
                      : 'bg-[var(--color-accent)] text-[var(--color-text-primary)] rounded-tl-none'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <div
                    className={`text-[10px] mt-1 ${
                      msg.sender === 'user' ? 'text-blue-200' : 'text-[var(--color-text-tertiary)]'
                    }`}
                  >
                    {new Intl.DateTimeFormat('en-US', {
                      hour: '2-digit',
                      minute: '2-digit'
                    }).format(msg.timestamp)}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-[var(--color-border)]">
            <div className="flex space-x-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about paper/highlight..."
                className="flex-1 border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-[var(--color-primary)]"
              />
              <Button
                size="icon"
                variant="ghost"
                className="text-[var(--color-text-tertiary)]"
              >
                <PaperclipIcon className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                onClick={handleSendMessage}
                disabled={!message.trim()}
              >
                <SendIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Notes Tab */}
        <TabsContent value="notes" className="flex-1 flex flex-col p-0 m-0">
          <div className="p-4 border-b border-[var(--color-border)]">
            <Input
              placeholder="Search notes..."
              value={searchNotes}
              onChange={(e) => setSearchNotes(e.target.value)}
              className="mb-2 border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-[var(--color-primary)]"
            />
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onExportNotes?.('pdf')}
                className="text-xs"
              >
                Export as PDF
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onExportNotes?.('md')}
                className="text-xs"
              >
                Export as MD
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onExportNotes?.('txt')}
                className="text-xs"
              >
                Export as TXT
              </Button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4">
            {searchNotes.trim() ? (
              // Show search results
              <div className="space-y-4">
                {filteredNotes.length === 0 ? (
                  <p className="text-sm text-[var(--color-text-tertiary)] text-center">No notes found</p>
                ) : (
                  filteredNotes.map(note => (
                    <div key={note.id} className="bg-[var(--color-accent)] p-3 rounded-lg border border-[var(--color-border)]">
                      {note.highlightedText && (
                        <div className="bg-[var(--color-highlight-yellow)] p-2 rounded mb-2 text-sm italic">
                          "{note.highlightedText}"
                        </div>
                      )}
                      <p className="text-sm text-[var(--color-text-primary)]">{note.text}</p>
                      <div className="flex justify-between items-center mt-2">
                        <a
                          href={`#page=${note.page}`}
                          className="text-xs text-[var(--color-primary)] hover:underline"
                        >
                          Page {note.page}
                        </a>
                        <div className="flex space-x-2">
                          <button className="text-xs text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]">Edit</button>
                          <button
                            className="text-xs text-red-500 hover:text-red-700"
                            onClick={() => onDeleteNote?.(note.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              // Show notes grouped by page
              <div className="space-y-6">
                {Object.keys(groupedNotes).length === 0 ? (
                  <p className="text-sm text-[var(--color-text-tertiary)] text-center">No notes yet</p>
                ) : (
                  Object.entries(groupedNotes)
                    .sort(([pageA], [pageB]) => Number(pageA) - Number(pageB))
                    .map(([page, pageNotes]) => (
                      <div key={page} className="space-y-2">
                        <h3 className="text-sm font-medium text-[var(--color-text-primary)]">Page {page}</h3>
                        {pageNotes.map(note => (
                          <div key={note.id} className="bg-[var(--color-accent)] p-3 rounded-lg border border-[var(--color-border)]">
                            {note.highlightedText && (
                              <div className="bg-[var(--color-highlight-yellow)] p-2 rounded mb-2 text-sm italic">
                                "{note.highlightedText}"
                              </div>
                            )}
                            <p className="text-sm text-[var(--color-text-primary)]">{note.text}</p>
                            <div className="flex justify-end space-x-2 mt-2">
                              <button className="text-xs text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]">Edit</button>
                              <button
                                className="text-xs text-red-500 hover:text-red-700"
                                onClick={() => onDeleteNote?.(note.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))
                )}
              </div>
            )}
          </div>
        </TabsContent>

        {/* Comments Tab */}
        <TabsContent value="comments" className="flex-1 p-4">
          <div className="flex flex-col items-center justify-center h-full text-[var(--color-text-tertiary)]">
            <div className="w-16 h-16 bg-[var(--color-accent)] rounded-full flex items-center justify-center mb-4 border border-[var(--color-border)]">
              <span className="text-2xl">💬</span>
            </div>
            <p className="text-center">Comments feature coming soon</p>
            <p className="text-sm text-center mt-2">Discuss papers with colleagues and collaborators</p>
          </div>
        </TabsContent>

        {/* Similar Tab */}
        <TabsContent value="similar" className="flex-1 p-4">
          <div className="flex flex-col items-center justify-center h-full text-[var(--color-text-tertiary)]">
            <div className="w-16 h-16 bg-[var(--color-accent)] rounded-full flex items-center justify-center mb-4 border border-[var(--color-border)]">
              <span className="text-2xl">🔗</span>
            </div>
            <p className="text-center">Similar papers feature coming soon</p>
            <p className="text-sm text-center mt-2">Discover related research and expand your knowledge</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default RightSidebar;