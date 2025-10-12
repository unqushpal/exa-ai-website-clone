import React from "react";
import { Workspace } from "@/components/app/workspace";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function Page({ params }: { params: { documentId: string } }) {
  return (
    <ProtectedRoute>
      <Workspace docId={params.documentId} />
    </ProtectedRoute>
  );
}