"use client"

import { useState, useRef, useEffect, type FormEvent } from "react"
import { Send, Sparkles } from "lucide-react"
import type { Message, QueryErrorData, QuerySuccessData, UploadSuccessData } from "@/lib/types"
import { postQuery } from "@/app/services/api"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { FileUpload } from "./FileUpload"
import Welcome from "./Welcome"
import { MessageItem } from "./Message"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [uploadedData, setUploadedData] = useState<UploadSuccessData | null>(null)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollAreaRef.current) {
        setTimeout(() => {
            scrollAreaRef.current!.scrollTo({ top: scrollAreaRef.current!.scrollHeight, behavior: 'smooth' });
        }, 100);
    }
  }, [messages])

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
            // The data payload on error can be QueryErrorData or null.
            queryErrorData: response.data ? (response.data as QueryErrorData) : undefined
        };
    }
    
    setMessages(prev => prev.filter(m => !m.isLoading).concat(aiMessage));
    setIsLoading(false);
  }
  
  const handleUploadSuccess = (data: UploadSuccessData) => {
    setUploadedData(data);
    setMessages([{
        id: `ai-upload-success-${Date.now()}`,
        type: 'ai',
        content: `Successfully loaded **${data.table_name}**. It has **${data.rows_loaded}** rows. Now you can ask me anything about it!`
    }]);
  }

  return (
    <div className="h-full grid grid-cols-1 md:grid-cols-12 gap-6">
      <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-6 animate-fade-in-up">
        <FileUpload onUploadSuccess={handleUploadSuccess} disabled={isLoading} />
        {uploadedData && (
             <Card className="bg-card/50 border-white/10 animate-fade-in">
                <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
                    <Sparkles className="w-5 h-5 text-primary" /> 
                    <CardTitle className="text-base font-semibold">Current Dataset</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="font-medium text-white">{uploadedData.table_name}</p>
                    <p className="text-white/60 text-xs">{uploadedData.rows_loaded} rows</p>
                    <p className="text-white/60 text-xs truncate" title={uploadedData.columns.join(", ")}>Columns: {uploadedData.columns.join(", ")}</p>
                </CardContent>
            </Card>
        )}
      </div>

      <div className="md:col-span-8 lg:col-span-9 h-full flex flex-col bg-card/50 border border-white/10 rounded-lg shadow-2xl shadow-black/20">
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
          <p className="text-xs text-white/50 mt-2">
            Example: "What are the total sales per region?"
          </p>
        </div>
      </div>
    </div>
  )
}
