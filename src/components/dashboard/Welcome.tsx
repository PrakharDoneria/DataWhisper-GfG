"use client"
import { Lightbulb } from "lucide-react";

interface EmptyDashboardProps {
    setInput: (input: string) => void;
}

const exampleQueries = [
    "Total sales by region",
    "Show top 5 products by sales",
    "Monthly revenue trend",
    "Sales distribution by product category"
];

export default function EmptyDashboard({ setInput }: EmptyDashboardProps) {
  return (
    <div className="flex-1 flex items-center justify-center text-center animate-fade-in col-span-1 xl:col-span-2">
      <div className="max-w-2xl">
        <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lightbulb className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white mb-4">
          Your Dashboard Awaits
        </h1>
        <p className="text-lg text-white/60 mb-8">
          Ask a question about your data to generate your first chart. Not sure where to start? Try one of these examples.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {exampleQueries.map((q) => (
                <button
                    key={q}
                    onClick={() => setInput(q)}
                    className="p-4 bg-card/80 border border-white/10 rounded-lg text-left hover:bg-secondary/80 hover:border-primary/50 transition-all duration-300"
                >
                    <p className="font-semibold text-white/90">{q}</p>
                </button>
            ))}
        </div>
      </div>
    </div>
  )
}
