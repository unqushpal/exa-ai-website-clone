import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "LearnSphere - AI-Powered Learning Platform",
  description: "Transform your learning experience with AI-powered study tools, flashcards, and personalized learning paths.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
  <html lang="en" suppressHydrationWarning>
  <body className="antialiased font-mono">
  <ErrorReporter />
  <Script
  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
  strategy="afterInteractive"
  data-target-origin="*"
  data-message-type="ROUTE_CHANGE"
  data-include-search-params="true"
  data-only-in-iframe="true"
  data-debug="true"
  data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
  />
  <ThemeProvider
  attribute="class"
    defaultTheme="light"
    enableSystem
      disableTransitionOnChange
      >
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
