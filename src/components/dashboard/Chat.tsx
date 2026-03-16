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
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 h-full">
      <div className="md:col-span-1 lg:col-span-1 flex flex-col gap-4 animate-fade-in-up">
        <FileUpload onUploadSuccess={handleUploadSuccess} disabled={isLoading} />
        {uploadedData && (
             <div className="rounded-lg border bg-card/50 p-4 text-sm animate-fade-in">
                <h3 className="font-semibold text-primary flex items-center gap-2"><Sparkles className="w-4 h-4" /> Current Dataset</h3>
                <p className="font-medium mt-2">{uploadedData.table_name}</p>
                <p className="text-muted-foreground text-xs">{uploadedData.rows_loaded} rows</p>
                <p className="text-muted-foreground text-xs truncate" title={uploadedData.columns.join(", ")}>Columns: {uploadedData.columns.join(", ")}</p>
            </div>
        )}
      </div>

      <div className="md:col-span-2 lg:col-span-3 h-full flex flex-col bg-card border rounded-lg shadow-sm">
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <div className="p-4 md:p-6 space-y-6">
            {messages.length === 0 ? <Welcome /> : messages.map((m) => (
                <MessageItem key={m.id} message={m} />
            ))}
          </div>
        </ScrollArea>
        <div className="border-t p-4 bg-background/50 rounded-b-lg">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={uploadedData ? "Ask about your data..." : "Please upload a CSV file first"}
              className="flex-1 bg-background"
              disabled={isLoading || !uploadedData}
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim() || !uploadedData} className="transition-transform active:scale-95">
              <Send className="h-4 w-4" />
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-2">
            Example: "What are the total sales per region?"
          </p>
        </div>
      </div>
    </div>
  )
}
