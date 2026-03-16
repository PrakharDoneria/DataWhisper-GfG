"use client"

import type { Message } from "@/lib/types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bot, User, BarChart, FileText, BrainCircuit, AlertCircle } from "lucide-react"
import ChartRenderer from "./ChartRenderer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function MessageItem({ message }: { message: Message }) {
  const isUser = message.type === "user"

  if (message.isLoading) {
    return (
      <div className="flex items-start gap-4">
        <Avatar className="h-8 w-8 border">
          <AvatarFallback><Bot className="h-5 w-5" /></AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-4">
          <Skeleton className="h-[250px] w-full rounded-xl" />
          <div className="grid gap-4 md:grid-cols-2">
            <Skeleton className="h-[120px] w-full rounded-xl" />
            <Skeleton className="h-[120px] w-full rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`flex items-start gap-4 ${isUser ? "justify-end" : ""}`}>
      {!isUser && (
        <Avatar className="h-8 w-8 border">
            <AvatarFallback><Bot className="h-5 w-5" /></AvatarFallback>
        </Avatar>
      )}
      
      <div className={`flex flex-col gap-2 max-w-4xl ${isUser ? "items-end" : "items-start"}`}>
        {isUser && message.content ? (
          <div className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">
            <p>{message.content}</p>
          </div>
        ) : null}

        {!isUser && message.queryResponse && (
          <div className="w-full space-y-4">
             <div className="h-[300px] min-h-[250px] w-full">
                <ChartRenderer chartInfo={message.queryResponse.chart_info} data={message.queryResponse.data} />
             </div>
             <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Insight</CardTitle>
                        <BrainCircuit className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm">{message.queryResponse.insight}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Summary</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent className="text-sm">
                        <p>Rows: {message.queryResponse.summary.row_count}</p>
                        <p>Columns: {message.queryResponse.summary.column_count}</p>
                        <p className="truncate">({message.queryResponse.summary.columns.join(", ")})</p>
                    </CardContent>
                </Card>
             </div>
          </div>
        )}

        {!isUser && message.error && (
            <Card className="bg-destructive/10 border-destructive">
                 <CardHeader className="flex flex-row items-center gap-2 space-y-0">
                    <AlertCircle className="h-5 w-5 text-destructive"/>
                    <CardTitle className="text-destructive">Query Error</CardTitle>
                 </CardHeader>
                 <CardContent>
                    <p className="text-destructive">{message.error}</p>
                 </CardContent>
            </Card>
        )}
      </div>

      {isUser && (
        <Avatar className="h-8 w-8 border">
          <AvatarFallback><User className="h-5 w-5" /></AvatarFallback>
        </Avatar>
      )}
    </div>
  )
}
