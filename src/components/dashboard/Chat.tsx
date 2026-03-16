"use client"

import { useState, useRef, useEffect, type FormEvent } from "react"
import { Send, Sparkles } from "lucide-react"
import Link from "next/link";
import type { Message, QueryErrorData, QuerySuccessData } from "@/lib/types"
import { postQuery } from "@/app/services/api"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import Welcome from "./Welcome"
import { MessageItem } from "./Message"
import { useAppContext } from "@/contexts/AppContext";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { uploadedData } = useAppContext();
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollAreaRef.current) {
        setTimeout(() => {
            const viewport = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
            if (viewport) {
              viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
            }
        }, 100);
    }
  }, [messages])
  
  // Reset chat if uploaded data changes
  useEffect(() => {
    setMessages([]);
    if (uploadedData) {
        setMessages([{
            id: `ai-upload-success-${Date.now()}`,
            type: 'ai',
            content: `Successfully loaded **${uploadedData.table_name}**. It has **${uploadedData.rows_loaded}** rows. I'm ready to answer your questions.`
        }]);
    }
  }, [uploadedData]);


  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading || !uploadedData) return

    const userMessage: Message = { id: `user-${Date.now()}`, type: "user", content: input }
    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)
    setInput("")

    // Wait a bit for the user message to render, then show loading
    setTimeout(() => {
        const loadingMessage: Message = { id: `ai-loading-${Date.now()}`, type: "ai", isLoading: true }
        setMessages(prev => [...prev, loadingMessage])
    }, 200)

    const lastAiResponse = [...messages].reverse().find(m => m.type === 'ai' && m.queryResponse)
    const previous_query = lastAiResponse?.queryResponse?.user_query
    const previous_sql = lastAiResponse?.queryResponse?.generated_sql
    
    const response = await postQuery(input, previous_query, previous_sql);

    let aiMessage: Message;
    if (response.success) {
        aiMessage = {
            id: `ai-${Date.now()}`,
            type: 'ai',
            queryResponse: response.data as QuerySuccessData,
        };
    } else {
        aiMessage = {
            id: `ai-${Date.now()}`,
            type: 'ai',
            error: response.error,
            queryErrorData: response.data ? (response.data as QueryErrorData) : undefined
        };
    }
    
    setMessages(prev => prev.filter(m => !m.isLoading).concat(aiMessage));
    setIsLoading(false);
  }
  
  if (!uploadedData) {
    return (
        <div className="text-center h-[70vh] flex flex-col items-center justify-center">
            <Sparkles className="w-16 h-16 text-primary/50 mb-4"/>
            <h2 className="text-2xl font-bold text-white mb-2">No Data Uploaded</h2>
            <p className="text-white/60 mb-6">Please upload a CSV file to start chatting with your data.</p>
            <Link href="/upload">
                <Button className="bg-primary hover:bg-primary/90 text-white">
                    Upload Data
                </Button>
            </Link>
        </div>
    )
  }

  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col bg-card/50 border border-white/10 rounded-lg shadow-2xl shadow-black/20">
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-4 md:p-6 space-y-6">
          {messages.length === 0 ? <Welcome /> : messages.map((m) => (
              <MessageItem key={m.id} message={m} />
          ))}
        </div>
      </ScrollArea>
      <div className="border-t border-white/10 p-4 bg-card/50 rounded-b-lg">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={uploadedData ? "Ask about your data..." : "Please upload a CSV file first"}
            className="flex-1 bg-secondary/50 border-white/10 focus:ring-primary focus:border-primary"
            disabled={isLoading || !uploadedData}
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim() || !uploadedData} className="bg-primary hover:bg-primary/90 text-white transition-transform active:scale-95 shrink-0">
            <Send className="h-4 w-4" />
          </Button>
        </form>
        <p className="text-xs text-white/50 mt-2 font-mono">
          Example: "What are the total sales per region?"
        </p>
      </div>
    </div>
  )
}
