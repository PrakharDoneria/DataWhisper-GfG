"use client"
import { Zap } from "lucide-react"

export default function Welcome() {
  return (
    <div className="flex h-full items-center justify-center p-4">
      <div className="w-full max-w-lg text-center animate-fade-in-up">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
          <Zap className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Welcome to DataWhisper
        </h1>
        <p className="text-muted-foreground mt-2 max-w-md mx-auto">
          Start by uploading a CSV file. Then, ask questions in natural language to instantly generate insights and visualizations.
        </p>
      </div>
    </div>
  )
}
