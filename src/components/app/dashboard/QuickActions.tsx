import React from 'react';
import { BookOpen, Brain, Target } from 'lucide-react';

interface QuickActionsProps {
  onUploadClick: () => void;
  onCreateFlashcardsClick: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  onUploadClick,
  onCreateFlashcardsClick
}) => {
  return (
    <section className="space-y-4">
      <h3 className="text-lg font-semibold text-[var(--color-black)]">
        Quick Actions
      </h3>
      
      <div className="space-y-3">
        {/* Create Flashcard Deck Button */}
        <button
          onClick={onCreateFlashcardsClick}
          className="w-full flex items-center gap-3 px-4 py-3 border border-[#666666] text-[#666666] rounded-lg font-medium transition-all hover:bg-[#666666] hover:text-white"
        >
          <div className="flex items-center justify-center w-8 h-8 bg-[#666666]/10 rounded-lg">
            <BookOpen className="h-4 w-4" />
          </div>
          <span>Create Flashcard Deck</span>
        </button>
        
        {/* AI Study Assistant */}
        <button
          onClick={() => {/* TODO: Implement AI study assistant */}}
          className="w-full flex items-center gap-3 px-4 py-3 border border-[#666666] text-[#666666] rounded-lg font-medium transition-all hover:bg-[#666666] hover:text-white"
        >
          <div className="flex items-center justify-center w-8 h-8 bg-[#666666]/10 rounded-lg">
            <Brain className="h-4 w-4" />
          </div>
          <span>AI Study Assistant</span>
        </button>
        
        {/* Practice Quiz */}
        <button
          onClick={() => {/* TODO: Implement practice quiz */}}
          className="w-full flex items-center gap-3 px-4 py-3 border border-[#666666] text-[#666666] rounded-lg font-medium transition-all hover:bg-[#666666] hover:text-white"
        >
          <div className="flex items-center justify-center w-8 h-8 bg-[#666666]/10 rounded-lg">
            <Target className="h-4 w-4" />
          </div>
          <span>Practice Quiz</span>
        </button>
      </div>
    </section>
  );
};