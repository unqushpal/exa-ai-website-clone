'use client';

import React from 'react';
import StudyWorkspace from '@/components/learnsphere/StudyWorkspace';

export default function StudyPage() {
  // In a real app, these would come from a database or API
  const documentUrl = 'https://arxiv.org/pdf/2303.08774.pdf';
  const documentTitle = 'GPT-4 Technical Report';
  const lastModified = new Date('2023-03-15');

  return (
    <StudyWorkspace 
      documentUrl={documentUrl}
      documentTitle={documentTitle}
      lastModified={lastModified}
    />
  );
}