import React, { useState } from 'react';
import { Grid3X3, List, FileText, Calendar, MoreHorizontal, Play, Trash2 } from 'lucide-react';
import { Doc } from '../dashboard';

interface AllDocumentsSectionProps {
  docs: Doc[];
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  onDocumentClick: (docId: string) => void;
}

interface DocumentCardV2Props {
  doc: Doc;
  onClick: () => void;
}

interface DocumentTableProps {
  docs: Doc[];
  onDocumentClick: (docId: string) => void;
}

const DocumentCardV2: React.FC<DocumentCardV2Props> = ({ doc, onClick }) => {
  const [showActions, setShowActions] = useState(false);

  return (
    <div 
      className="group relative rounded-xl border bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
      onClick={onClick}
    >
      {/* Quick Actions Menu */}
      {showActions && (
        <div className="absolute top-3 right-3 z-10">
          <div className="relative">
            <button 
              className="p-1 rounded-md bg-white shadow-md border hover:bg-gray-50 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                // Handle actions menu
              }}
            >
              <MoreHorizontal className="h-4 w-4 text-[var(--color-medium-gray)]" />
            </button>
          </div>
        </div>
      )}

      {/* Thumbnail */}
      <div className="mb-3 h-32 w-full rounded-lg bg-gradient-to-br from-[#666666]/5 to-[#666666]/10 flex items-center justify-center">
        <FileText className="h-8 w-8 text-[#666666]/40" />
      </div>
      
      {/* Document Info */}
      <div className="space-y-2">
        <h3 className="font-medium text-[var(--color-black)] line-clamp-2 text-sm">
          {doc.title}
        </h3>
        
        <div className="flex items-center gap-2 text-xs text-[var(--color-light-gray)]">
          <Calendar className="h-3 w-3" />
          <span>Uploaded {doc.uploadedAt}</span>
        </div>
        
        {/* Progress Bar - Less Prominent */}
        <div className="space-y-1">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-off-white)]">
            <div
              className="h-full rounded-full bg-[#666666] transition-all"
              style={{ width: `${doc.progress}%` }}
            />
          </div>
          <div className="text-right text-xs text-[var(--color-light-gray)]">{doc.progress}%</div>
        </div>
      </div>
    </div>
  );
};

const DocumentTable: React.FC<DocumentTableProps> = ({ docs, onDocumentClick }) => {
  return (
    <div className="overflow-hidden rounded-xl border bg-white">
      <table className="w-full">
        <thead className="bg-[var(--color-off-white)]/50 border-b">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-medium-gray)] uppercase tracking-wider">
              Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-medium-gray)] uppercase tracking-wider">
              Last Opened
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-[var(--color-medium-gray)] uppercase tracking-wider">
              Progress
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-[var(--color-medium-gray)] uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {docs.map((doc) => (
            <tr 
              key={doc.id} 
              className="hover:bg-[var(--color-off-white)]/30 cursor-pointer transition-colors"
              onClick={() => onDocumentClick(doc.id)}
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-[#666666]" />
                  <div>
                    <div className="text-sm font-medium text-[var(--color-black)]">{doc.title}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--color-medium-gray)]">
                {doc.uploadedAt}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-[var(--color-off-white)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#666666] rounded-full transition-all"
                      style={{ width: `${doc.progress}%` }}
                    />
                  </div>
                  <span className="text-sm text-[var(--color-medium-gray)] min-w-[3rem]">{doc.progress}%</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <button 
                  className="p-1 rounded-md hover:bg-gray-100 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle actions menu
                  }}
                >
                  <MoreHorizontal className="h-4 w-4 text-[var(--color-medium-gray)]" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const AllDocumentsSection: React.FC<AllDocumentsSectionProps> = ({
  docs,
  viewMode,
  onViewModeChange,
  onDocumentClick
}) => {
  return (
    <section className="space-y-6">
      {/* Header with View Toggle */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-[var(--color-black)]">
          My Documents
        </h2>
        
        <div className="flex items-center gap-1 p-1 bg-[var(--color-off-white)] rounded-lg">
          <button
            onClick={() => onViewModeChange('grid')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'grid'
                ? 'bg-white shadow-sm text-[#666666]'
                : 'text-[var(--color-medium-gray)] hover:text-[#666666]'
            }`}
          >
            <Grid3X3 className="h-4 w-4" />
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'list'
                ? 'bg-white shadow-sm text-[#666666]'
                : 'text-[var(--color-medium-gray)] hover:text-[#666666]'
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Content based on view mode */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {docs.map((doc) => (
            <DocumentCardV2
              key={doc.id}
              doc={doc}
              onClick={() => onDocumentClick(doc.id)}
            />
          ))}
        </div>
      ) : (
        <DocumentTable docs={docs} onDocumentClick={onDocumentClick} />
      )}
    </section>
  );
};