import React from "react";
import { PracticeView } from "@/components/app/practice";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function Page({ params }: { params: { deckId: string } }) {
  return (
    <ProtectedRoute>
      <PracticeView deckId={params.deckId} />
    </ProtectedRoute>
  );
}