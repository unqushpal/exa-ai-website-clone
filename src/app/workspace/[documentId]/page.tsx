import React from "react";
import { Workspace } from "@/components/app/workspace";

export default function Page({ params }: { params: { documentId: string } }) {
  return <Workspace docId={params.documentId} />;
}