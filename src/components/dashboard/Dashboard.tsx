"use client"

import { Bot } from "lucide-react"
import Chat from "./Chat"

export default function Dashboard() {
  return (
    <div className="h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 relative">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-black/5 via-primary/5 to-accent/5 pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-radial-gradient from-primary/10 to-transparent blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-radial-gradient from-accent/10 to-transparent blur-3xl pointer-events-none translate-x-1/2 translate-y-1/2"></div>
        
        <header className="border-b border-white/10 p-4 animate-fade-in backdrop-blur-sm z-10">
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Bot className="h-7 w-7 text-primary" />
              <span>DataWhisper</span>
            </h1>
            <p className="text-white/60">Your Conversational BI Assistant</p>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-hidden z-10">
            <Chat />
        </main>
    </div>
  )
}
