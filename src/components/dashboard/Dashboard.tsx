"use client"

import { Bot } from "lucide-react"
import Chat from "./Chat"

export default function Dashboard() {
  return (
    <div className="h-screen bg-background text-foreground flex flex-col selection:bg-primary/20">
        <header className="border-b p-4 animate-fade-in">
            <h1 className="text-2xl font-bold text-primary tracking-tight flex items-center gap-2">
              <Bot className="h-7 w-7" />
              <span>DataWhisper</span>
            </h1>
            <p className="text-muted-foreground">Your Conversational BI Assistant</p>
        </header>
        <main className="flex-1 p-4 overflow-hidden">
            <Chat />
        </main>
    </div>
  )
}
