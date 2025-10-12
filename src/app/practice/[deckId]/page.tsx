import React from "react";
import { PracticeView } from "@/components/app/practice";

export default function Page({ params }: { params: { deckId: string } }) {
  return <PracticeView deckId={params.deckId} />;
}