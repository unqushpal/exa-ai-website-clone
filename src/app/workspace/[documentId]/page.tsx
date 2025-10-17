"use client";

import React, { useState } from "react";
import { BookOpen, MessageCircle, HelpCircle, RotateCcw, Library, Settings, User, Send, Bot, Highlighter, AtSign, StickyNote, MessageSquare } from "lucide-react";

export default function Page({ params }: { params: { documentId: string } }) {
  const { documentId } = params;
  const [activeNav, setActiveNav] = useState("Read");
  const [activeTab, setActiveTab] = useState("Assistant");

  return (
  <div className="flex h-screen bg-background font-mono">
      {/* Left Navigation Sidebar */}
      <div className="hidden md:flex w-64 bg-card border-r border-border flex flex-col">
        {/* Header */}
        <div className="p-4">
        <div className="flex items-center">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
        <span className="text-primary-foreground font-bold text-sm">LS</span>
        </div>
        <span className="ml-2 text-foreground font-semibold">LearnSphere</span>
        </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 px-2">
          {[
            { label: "Read", icon: BookOpen },
            { label: "AI Chat", icon: MessageCircle },
            { label: "MCQ Quiz", icon: HelpCircle },
            { label: "Revise", icon: RotateCcw },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              className={`w-full flex items-center p-3 rounded-lg transition-all duration-200 ${
                activeNav === item.label
                  ? "bg-accent text-primary border-l-4 border-primary shadow-sm"
                  : "text-foreground hover:bg-accent hover:shadow-sm"
              }`}
            >
              {React.createElement(item.icon, { className: "mr-3 w-5 h-5" })}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Divider */}
        <div className="border-t border-border mx-2"></div>

        {/* Library/Settings */}
        <div className="px-2 py-4">
        {[
        { label: "My Library", icon: Library },
        { label: "Settings", icon: Settings },
        ].map((item) => (
        <button
        key={item.label}
        className="w-full flex items-center p-3 rounded-lg text-foreground hover:bg-accent hover:shadow-sm transition-all duration-200"
        >
        {React.createElement(item.icon, { className: "mr-3 w-5 h-5" })}
        <span className="font-medium">{item.label}</span>
        </button>
        ))}
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-border">
        <div className="flex items-center">
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-sm">
        <User className="w-4 h-4 text-primary-foreground" />
        </div>
        <span className="ml-3 text-foreground font-medium">User Name</span>
        </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col bg-background">
      {/* Header Bar */}
      <div className="bg-card/80 backdrop-blur-sm border-b border-border p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center">
          <span className="text-muted-foreground">My Library /</span>
          <span className="ml-2 text-foreground font-medium">Document {documentId}</span>
          </div>
          <input
          type="text"
          placeholder="Search document..."
          className="px-4 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent shadow-sm transition-all duration-200 bg-background text-foreground"
          />
        </div>

        {/* PDF Viewer Placeholder */}
        <div className="flex-1 relative flex items-center justify-center bg-gradient-to-br from-background to-muted">
        <div className="border-2 border-dashed border-border rounded-2xl p-12 text-center shadow-inner bg-card/50 backdrop-blur-sm">
        <div className="mb-4">
        <BookOpen className="w-16 h-16 text-muted-foreground mx-auto" />
        </div>
        <span className="text-foreground text-xl font-medium">PDF viewer will be displayed here</span>
        <p className="text-muted-foreground mt-2">Upload or select a document to start reading</p>
        </div>

        {/* Floating Controls */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-card/90 backdrop-blur-md shadow-xl rounded-2xl p-3 flex items-center space-x-6 border border-border/20">
        <button className="text-muted-foreground hover:text-primary transition-colors duration-200 p-1 rounded-lg hover:bg-accent">
        <span className="text-lg font-bold">&lt;</span>
        </button>
        <span className="text-foreground font-medium">1 / 10</span>
        <button className="text-muted-foreground hover:text-primary transition-colors duration-200 p-1 rounded-lg hover:bg-accent">
        <span className="text-lg font-bold">&gt;</span>
        </button>
        <div className="border-l border-border h-8 mx-2"></div>
        <button className="text-muted-foreground hover:text-primary transition-colors duration-200 p-1 rounded-lg hover:bg-accent">
        <span className="text-lg font-bold">-</span>
        </button>
        <span className="text-foreground font-medium">100%</span>
        <button className="text-muted-foreground hover:text-primary transition-colors duration-200 p-1 rounded-lg hover:bg-accent">
        <span className="text-lg font-bold">+</span>
        </button>
        </div>
        </div>
      </div>

      {/* Right AI Assistant Sidebar */}
      <div className="hidden lg:flex w-96 bg-card/95 backdrop-blur-sm border-l border-border flex flex-col shadow-xl">
        {/* Tabs */}
        <div className="border-b border-border p-4">
        <div className="flex space-x-6">
        {[
        { label: "Assistant", icon: Bot },
        { label: "My Notes", icon: StickyNote },
        { label: "Comments", icon: MessageSquare },
        ].map((tab) => (
        <button
        key={tab.label}
        onClick={() => setActiveTab(tab.label)}
        className={`pb-2 font-medium transition-all duration-200 flex items-center space-x-2 ${
        activeTab === tab.label
        ? "text-primary border-b-2 border-primary"
        : "text-muted-foreground hover:text-foreground"
        }`}
        >
        {React.createElement(tab.icon, { className: "w-4 h-4" })}
        <span>{tab.label}</span>
        </button>
        ))}
        </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 flex flex-col">
          {activeTab === "Assistant" && (
            <>
              {/* Welcome Area */}
              <div className="p-4">
              <div className="flex items-center mb-4">
              <Bot className="w-8 h-8 mr-3 text-primary" />
              <p className="text-foreground">
              Hi! I'm here to help you study. Select text from the document or ask me a question below.
              </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 mb-4">
              <div className="bg-accent p-4 rounded-xl border border-border shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer">
              <div className="flex items-center">
              <Highlighter className="w-6 h-6 mr-3 text-primary" />
              <div>
              <div className="font-medium text-foreground">Highlight & Ask</div>
              <div className="text-muted-foreground text-sm">Select any part of the paper to ask specific questions.</div>
              </div>
              </div>
              </div>
              <div className="bg-accent p-4 rounded-xl border border-border shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer">
              <div className="flex items-center">
              <AtSign className="w-6 h-6 mr-3 text-primary" />
              <div>
              <div className="font-medium text-foreground">Add Context</div>
              <div className="text-muted-foreground text-sm">Type '@' to reference other papers and expand the discussion.</div>
              </div>
              </div>
              </div>
              </div>

                {/* Suggested Prompts */}
                <div className="space-y-2">
                <button className="w-full text-left p-3 bg-accent rounded-xl text-foreground hover:bg-accent/80 transition-all duration-200 shadow-sm hover:shadow-md border border-border">
                Summarize this paper
                </button>
                <button className="w-full text-left p-3 bg-accent rounded-xl text-foreground hover:bg-accent/80 transition-all duration-200 shadow-sm hover:shadow-md border border-border">
                Explain the methodology
                </button>
                </div>
                </div>

                {/* Chat Input Area */}
                <div className="mt-auto p-4 border-t border-border bg-gradient-to-t from-background to-muted">
                <div className="flex bg-background rounded-2xl shadow-lg border border-border overflow-hidden">
                <textarea
                placeholder="Ask anything about this paper..."
                className="flex-1 px-4 py-3 focus:outline-none resize-none text-foreground placeholder-muted-foreground"
                rows={1}
                ></textarea>
                <button className="px-4 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 flex items-center">
                <Send className="w-4 h-4" />
                </button>
                </div>
                </div>
            </>
          )}

          {activeTab === "My Notes" && (
          <div className="p-4">
          <p className="text-muted-foreground">My Notes content here...</p>
          </div>
          )}

          {activeTab === "Comments" && (
          <div className="p-4">
          <p className="text-muted-foreground">Comments content here...</p>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}