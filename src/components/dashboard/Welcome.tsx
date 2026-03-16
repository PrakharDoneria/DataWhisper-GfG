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
      <div className="max-w-3xl">
        <div className="w-28 h-28 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_0] shadow-primary/20">
            <Lightbulb className="w-14 h-14 text-primary animate-pulse" />
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-white mb-4 bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent">
          Your Dashboard Awaits
        </h1>
        <p className="text-xl text-white/60 mb-10">
          Ask a question about your data to generate your first chart. Not sure where to start? Try one of these examples.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {exampleQueries.map((q) => (
                <button
                    key={q}
                    onClick={() => setInput(q)}
                    className="p-4 bg-black/20 backdrop-blur-lg border border-white/10 rounded-lg text-left hover:bg-white/5 hover:border-primary/80 transition-all duration-300 transform hover:scale-105"
                >
                    <p className="font-semibold text-white/90">{q}</p>
                </button>
            ))}
        </div>
      </div>
    </div>
  )
}
