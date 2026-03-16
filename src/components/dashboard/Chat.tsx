"use client"

import { useState, useRef, useEffect, type FormEvent } from "react"
import { Send, Sparkles } from "lucide-react"
import type { Message, UploadSuccessData } from "@/lib/types"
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
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading || !uploadedData) return

    const userMessage: Message = { id: Date.now().toString(), type: "user", content: input }
    const loadingMessage: Message = { id: (Date.now() + 1).toString(), type: "ai", isLoading: true }
    setMessages(prev => [...prev, userMessage, loadingMessage])
    setInput("")
    setIsLoading(true)

    const lastAiResponse = [...messages].reverse().find(m => m.type === 'ai' && m.queryResponse)
    const previous_query = lastAiResponse?.queryResponse?.user_query
    const previous_sql = lastAiResponse?.queryResponse?.generated_sql
    
    const response = await postQuery(input, previous_query, previous_sql)

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: "ai",
      queryResponse: response.success ? response.data : undefined,
      error: !response.success ? response.error : undefined,
    }
    
    setMessages(prev => prev.slice(0, -1).concat(aiMessage))
    setIsLoading(false)
  }
  
  const handleUploadSuccess = (data: UploadSuccessData) => {
    setUploadedData(data);
    setMessages([]); // Clear previous chat on new upload
  }

  const latestAiMessage = [...messages].reverse().find(m => m.type === 'ai');

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 h-full">
      <div className="md:col-span-1 lg:col-span-1 flex flex-col gap-4">
        <FileUpload onUploadSuccess={handleUploadSuccess} disabled={isLoading} />
        {uploadedData && (
             <div className="rounded-lg border bg-card p-4 text-sm">
                <h3 className="font-semibold text-primary flex items-center gap-2"><Sparkles className="w-4 h-4" /> Current Dataset</h3>
                <p className="font-medium mt-2">{uploadedData.table_name}</p>
                <p className="text-muted-foreground text-xs">{uploadedData.rows_loaded} rows</p>
                <p className="text-muted-foreground text-xs truncate" title={uploadedData.columns.join(", ")}>Columns: {uploadedData.columns.join(", ")}</p>
            </div>
        )}
      </div>

      <div className="md:col-span-2 lg:col-span-3 h-full flex flex-col bg-card border rounded-lg shadow-sm">
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-6">
            {messages.length === 0 ? <Welcome /> : messages.map((m) => (
                m.type === 'user' ? null : <MessageItem key={m.id} message={m} />
            ))}
            {latestAiMessage?.isLoading && <MessageItem message={latestAiMessage} />}
          </div>
        </ScrollArea>
        <div className="border-t p-4">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={uploadedData ? "Ask a question about your data..." : "Please upload a CSV file first"}
              className="flex-1"
              disabled={isLoading || !uploadedData}
            />
            <Button type="submit" disabled={isLoading || !input.trim() || !uploadedData}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-2">
            Tip: Try "What are the total sales per region?" or "Show sales trend over time".
          </p>
        </div>
      </div>
    </div>
  )
}
