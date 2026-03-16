"use client"

import { useState, type FormEvent, useEffect } from "react"
import { Sparkles, Send } from "lucide-react"
import Link from "next/link";
import type { QuerySuccessData, QueryErrorData } from "@/lib/types"
import { postQuery } from "@/app/services/api"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import EmptyDashboard from "./Welcome" // Repurposed Welcome.tsx
import { ChartWidget, ErrorWidget, LoadingWidget } from "./Message" // Repurposed Message.tsx
import { useAppContext } from "@/contexts/AppContext";
import { useToast } from "@/hooks/use-toast"

type Widget = 
  | { type: 'chart'; id: string; data: QuerySuccessData }
  | { type: 'error'; id: string; error: string; query: string, queryErrorData?: QueryErrorData };

export default function Chat() {
  const [widgets, setWidgets] = useState<Widget[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { uploadedData } = useAppContext();
  const { toast } = useToast();

  // Reset widgets if uploaded data changes
  useEffect(() => {
    setWidgets([]);
  }, [uploadedData]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading || !uploadedData) return

    const userQuery = input;
    setIsLoading(true)
    setInput("")

    const lastSuccessfulWidget = [...widgets].reverse().find(w => w.type === 'chart') as { type: 'chart', data: QuerySuccessData } | undefined;
    const previous_query = lastSuccessfulWidget?.data.user_query;
    const previous_sql = lastSuccessfulWidget?.data.generated_sql;
    
    const response = await postQuery(userQuery, previous_query, previous_sql);
    const widgetId = `widget-${Date.now()}`;

    if (response.success) {
        const newWidget: Widget = {
            type: 'chart',
            id: widgetId,
            data: response.data as QuerySuccessData,
        };
        setWidgets(prev => [...prev, newWidget]);
    } else {
        const newWidget: Widget = {
            type: 'error',
            id: widgetId,
            error: response.error || 'An unknown error occurred.',
            query: userQuery,
            queryErrorData: response.data as QueryErrorData | undefined
        };
        setWidgets(prev => [...prev, newWidget]);
        toast({
          variant: "destructive",
          title: "Query Failed",
          description: response.error,
        })
    }
    
    setIsLoading(false);
  }
  
  if (!uploadedData) {
    return (
        <div className="text-center h-[70vh] flex flex-col items-center justify-center animate-fade-in">
            <Sparkles className="w-16 h-16 text-primary mb-6 animate-pulse"/>
            <h2 className="text-3xl font-bold text-white mb-3">Welcome to DataWhisper</h2>
            <p className="text-lg text-white/60 mb-8 max-w-md">To get started, please upload a CSV file. Your personal BI assistant is ready to help you uncover insights.</p>
            <Link href="/upload">
                <Button size="lg">
                    Upload Data
                </Button>
            </Link>
        </div>
    )
  }

  return (
    <div className="flex flex-col h-full gap-8">
        <div className="bg-black/20 backdrop-blur-lg border border-white/5 rounded-xl shadow-2xl shadow-black/25 p-4 sticky top-4 z-30">
            <form onSubmit={handleSubmit} className="flex items-center gap-4">
                <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask a question to build your dashboard..."
                    className="flex-1 bg-black/30 border-white/10 text-base py-3 h-auto focus:ring-primary/50"
                    disabled={isLoading}
                />
                <Button type="submit" size="lg" disabled={isLoading || !input.trim()}>
                    <Send className="h-4 w-4 mr-2" />
                    Ask
                </Button>
            </form>
             <p className="text-xs text-white/50 mt-2 font-mono">
                e.g., "What are the total sales per region?" or "Show top 5 products by quantity"
            </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 pb-8">
            {widgets.map((widget) => (
                <div key={widget.id} className="animate-slide-up-fade-in">
                    {widget.type === 'chart' ? (
                        <ChartWidget widgetData={widget.data} />
                    ) : (
                        <ErrorWidget 
                            error={widget.error} 
                            query={widget.query} 
                            queryErrorData={widget.queryErrorData}
                        />
                    )}
                </div>
            ))}
            {isLoading && <LoadingWidget />}
        </div>
      
        {widgets.length === 0 && !isLoading && <EmptyDashboard setInput={setInput} />}

    </div>
  )
}
