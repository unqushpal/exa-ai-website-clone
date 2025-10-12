import React from "react";
import { NotesHub } from "@/components/app/notes-hub";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function Page() {
  return (
    <ProtectedRoute>
      <NotesHub />
    </ProtectedRoute>
  );
}