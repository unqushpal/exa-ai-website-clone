import React from 'react';
import { ChevronRight, FileText, Clock } from 'lucide-react';
import { Doc } from '../dashboard';

interface ContinueLearningSectionProps {
  featuredDocs: Doc[];
  onDocumentClick: (docId: string) => void;
}

interface FeaturedDocumentCardProps {
  doc: Doc;
  onClick: () => void;
}

const FeaturedDocumentCard: React.FC<FeaturedDocumentCardProps> = ({ doc, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="group w-full rounded-2xl border bg-white p-6 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Thumbnail with gradient and icon */}
      <div className="mb-4 h-40 w-full rounded-xl bg-gradient-to-br from-[#666666]/10 to-[#666666]/20 flex items-center justify-center">
        <FileText className="h-12 w-12 text-[#666666]/60" />
      </div>
      
      {/* Document Title */}
      <h3 className="text-lg font-semibold text-[var(--color-black)] mb-2 line-clamp-2">
        {doc.title}
      </h3>
      
      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm text-[var(--color-medium-gray)]">Progress</span>
          <span className="text-sm font-medium text-[var(--color-black)]">{doc.progress}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-off-white)]">
          <div
            className="h-full rounded-full bg-[#666666] transition-all duration-300"
            style={{ width: `${doc.progress}%` }}
          />
        </div>
      </div>
      
      {/* Last Activity */}
      {doc.lastActivity && (
        <div className="flex items-center gap-2 mb-4 text-sm text-[var(--color-medium-gray)]">
          <Clock className="h-4 w-4" />
          <span>Last activity: {doc.lastActivity}</span>
        </div>
      )}
      
      {/* CTA Button */}
      <div className="flex items-center justify-between">
        <span className="text-[#666666] font-semibold group-hover:text-[#1A1A1A] transition-colors">
          Continue Study
        </span>
        <ChevronRight className="h-5 w-5 text-[#666666] group-hover:translate-x-1 transition-transform" />
      </div>
    </button>
  );
};

export const ContinueLearningSection: React.FC<ContinueLearningSectionProps> = ({ 
  featuredDocs, 
  onDocumentClick 
}) => {
  if (featuredDocs.length === 0) {
    return null;
  }

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-[var(--color-black)]">
        Continue Learning
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {featuredDocs.map((doc) => (
          <FeaturedDocumentCard
            key={doc.id}
            doc={doc}
            onClick={() => onDocumentClick(doc.id)}
          />
        ))}
      </div>
    </section>
  );
};