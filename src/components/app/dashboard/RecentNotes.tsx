import React from 'react';
import { FileText, Clock } from 'lucide-react';
import { Note } from '../dashboard';

interface RecentNotesProps {
  notes: Note[];
}

interface QuickNoteCardProps {
  note: Note;
}

const QuickNoteCard: React.FC<QuickNoteCardProps> = ({ note }) => {
  return (
    <div className="p-4 bg-white border rounded-lg hover:shadow-sm transition-shadow cursor-pointer group">
      {/* Note snippet */}
      <p className="text-sm text-[var(--color-black)] line-clamp-3 mb-3 leading-relaxed">
        {note.snippet}
      </p>
      
      {/* Source document */}
      <div className="flex items-center gap-2 text-xs text-[var(--color-medium-gray)] mb-2">
        <FileText className="h-3 w-3" />
        <span>From {note.sourceDocument}</span>
      </div>
      
      {/* Created time */}
      <div className="flex items-center gap-2 text-xs text-[var(--color-light-gray)]">
        <Clock className="h-3 w-3" />
        <span>{note.createdAt}</span>
      </div>
    </div>
  );
};

export const RecentNotes: React.FC<RecentNotesProps> = ({ notes }) => {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--color-black)]">
          Recent Notes
        </h3>
        <button className="text-sm text-[var(--color-primary)] hover:text-[var(--color-deep-blue)] transition-colors">
          View all
        </button>
      </div>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {notes.length > 0 ? (
          notes.slice(0, 4).map((note) => (
            <QuickNoteCard key={note.id} note={note} />
          ))
        ) : (
          <div className="text-center py-8 text-[var(--color-medium-gray)]">
            <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No notes yet</p>
            <p className="text-xs">Start studying to create your first note</p>
          </div>
        )}
      </div>
    </section>
  );
};