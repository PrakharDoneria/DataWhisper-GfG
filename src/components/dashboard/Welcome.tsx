"use client"

export default function Welcome() {
  return (
    <div className="flex h-full items-center justify-center p-4">
      <div className="w-full max-w-2xl text-center animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-white/60">
          Unlock Your Data's Potential
        </h1>
        <p className="text-white/60 mt-4 max-w-lg mx-auto text-lg">
          Start by uploading a CSV file. Then, ask questions in natural language to instantly generate insights and visualizations.
        </p>
      </div>
    </div>
  )
}
