"use client"

import type { QuerySuccessData, QueryErrorData, Message } from "@/lib/types"
import ChartRenderer from "./ChartRenderer"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { BrainCircuit, FileText, AlertTriangle, Terminal } from "lucide-react"

export function ChartWidget({ widgetData }: { widgetData: QuerySuccessData }) {
  const { chart_info, data, insight, summary } = widgetData;
  return (
    <Card className="bg-black/20 backdrop-blur-lg border border-white/10 rounded-xl shadow-2xl shadow-black/25 overflow-hidden">
        <CardHeader className="p-6">
            <CardTitle className="text-white bg-gradient-to-br from-white to-white/70 bg-clip-text text-transparent">{chart_info.title}</CardTitle>
            <CardDescription className="text-white/60">{chart_info.description}</CardDescription>
        </CardHeader>
        <CardContent className="h-[350px] p-0">
            <ChartRenderer chartInfo={chart_info} data={data} />
        </CardContent>
        <div className="p-6 bg-black/20 border-t border-white/10 grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm font-medium text-white/80">
                    <BrainCircuit className="h-5 w-5 text-primary" />
                    <span>AI Insight</span>
                </div>
                <p className="text-sm text-white/70">{insight}</p>
            </div>
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm font-medium text-white/80">
                    <FileText className="h-5 w-5 text-accent" />
                    <span>Data Summary</span>
                </div>
                <div className="text-sm text-white/70 space-y-1 font-mono">
                    <p>Rows: <span className="font-semibold text-white">{summary.row_count}</span></p>
                    <p>Columns: <span className="font-semibold text-white">{summary.column_count}</span></p>
                    <p className="truncate text-white/60" title={summary.columns.join(", ")}>
                        ({summary.columns.join(", ")})
                    </p>
                </div>
            </div>
        </div>
    </Card>
  )
}

export function ErrorWidget({ error, query, queryErrorData }: { error: string; query: string; queryErrorData?: QueryErrorData; }) {
  return (
    <Card className="bg-destructive/5 border border-destructive/30 backdrop-blur-lg rounded-xl">
        <CardHeader>
            <div className="flex items-center gap-3">
                <AlertTriangle className="h-6 w-6 text-destructive"/>
                <CardTitle className="text-destructive text-lg">Query Failed</CardTitle>
            </div>
            <CardDescription className="text-destructive/80 pt-2">
                There was an error processing your request: "{query}"
            </CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm font-medium text-destructive/90">{error}</p>
            {queryErrorData?.generated_sql && (
                <div className="mt-4">
                    <p className="text-xs font-semibold text-destructive/70 flex items-center gap-1.5"><Terminal className="h-3 w-3" /> Generated SQL:</p>
                    <pre className="mt-1 p-2 bg-black/50 rounded-md text-xs font-mono text-destructive/80 overflow-x-auto">
                        <code>{queryErrorData.generated_sql}</code>
                    </pre>
                </div>
            )}
        </CardContent>
    </Card>
  )
}

export function LoadingWidget() {
    return (
        <Card className="bg-black/20 backdrop-blur-lg border border-white/10 rounded-xl shadow-2xl shadow-black/25 overflow-hidden">
            <CardHeader className="p-6">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2 mt-2" />
            </CardHeader>
            <CardContent className="h-[350px] p-0">
                <Skeleton className="h-full w-full" />
            </CardContent>
            <div className="p-6 bg-black/20 border-t border-white/10 grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                </div>
                <div className="space-y-2">
                    <Skeleton className="h-5 w-28" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-1/2" />
                </div>
            </div>
        </Card>
      )
}

// Keep this export to avoid breaking changes, even though it's not used in the new flow.
export function MessageItem({ message }: { message: Message }) {
    return null;
}
