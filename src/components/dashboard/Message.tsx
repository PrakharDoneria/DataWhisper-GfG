"use client"

import type { Message } from "@/lib/types"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bot, User, BrainCircuit, FileText, AlertCircle, Terminal } from "lucide-react"
import ChartRenderer from "./ChartRenderer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

export function MessageItem({ message }: { message: Message }) {
  const isUser = message.type === "user"

  if (message.isLoading) {
    return (
      <div className="flex items-start gap-4 animate-fade-in">
        <Avatar className="h-8 w-8 border">
          <AvatarFallback><Bot className="h-5 w-5" /></AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-2 pt-1">
          <Skeleton className="h-6 w-1/2 rounded-md" />
          <Skeleton className="h-4 w-1/3 rounded-md" />
        </div>
      </div>
    )
  }

  const messageContainerClasses = cn(
    "flex items-start gap-4 w-full animate-fade-in-up",
    isUser && "justify-end"
  );
  
  const contentContainerClasses = cn(
    "flex flex-col gap-2 max-w-4xl",
    isUser ? "items-end" : "items-start"
  );

  return (
    <div className={messageContainerClasses}>
      {!isUser && (
        <Avatar className="h-8 w-8 border">
            <AvatarFallback><Bot className="h-5 w-5" /></AvatarFallback>
        </Avatar>
      )}
      
      <div className={contentContainerClasses}>
        {isUser && message.content ? (
          <div className="rounded-lg bg-primary px-4 py-2.5 text-primary-foreground shadow-md">
            <p>{message.content}</p>
          </div>
        ) : null}

        {!isUser && (
            <div className="w-full space-y-4">
                {message.content && (
                    <div className="rounded-lg bg-card px-4 py-2.5 shadow-sm border">
                        <p dangerouslySetInnerHTML={{ __html: message.content.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-primary">$1</strong>') }} />
                    </div>
                )}
                {message.queryResponse && (
                    <>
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
                                    <p className="text-sm text-foreground/80">{message.queryResponse.insight}</p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Summary</CardTitle>
                                    <FileText className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent className="text-sm text-foreground/80">
                                    <p>Rows: {message.queryResponse.summary.row_count}</p>
                                    <p>Columns: {message.queryResponse.summary.column_count}</p>
                                    <p className="truncate">({message.queryResponse.summary.columns.join(", ")})</p>
                                </CardContent>
                            </Card>
                        </div>
                    </>
                )}
                {message.error && (
                    <Card className="bg-destructive/10 border-destructive">
                         <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
                            <AlertCircle className="h-5 w-5 text-destructive"/>
                            <CardTitle className="text-destructive text-base">Query Error</CardTitle>
                         </CardHeader>
                         <CardContent>
                            <p className="text-sm text-destructive/90">{message.error}</p>
                            {message.queryErrorData?.generated_sql && (
                                <div className="mt-4">
                                    <p className="text-xs font-semibold text-destructive/70 flex items-center gap-1.5"><Terminal className="h-3 w-3" /> Generated SQL:</p>
                                    <pre className="mt-1 p-2 bg-black/20 rounded-md text-xs font-mono text-destructive/80 overflow-x-auto">
                                        <code>{message.queryErrorData.generated_sql}</code>
                                    </pre>
                                </div>
                            )}
                         </CardContent>
                    </Card>
                )}
            </div>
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
