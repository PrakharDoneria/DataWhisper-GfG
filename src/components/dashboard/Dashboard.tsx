"use client"

import Chat from "./Chat"

export default function Dashboard() {
  return (
    <div className="h-screen bg-background text-foreground flex flex-col">
        <header className="border-b p-4">
            <h1 className="text-2xl font-bold text-primary tracking-tight">DataWhisper Dashboard</h1>
            <p className="text-muted-foreground">Your Conversational BI Assistant</p>
        </header>
        <main className="flex-1 p-4 overflow-hidden">
            <Chat />
        </main>
    </div>
  )
}
