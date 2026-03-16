"use client"

import type { QuerySuccessData, QueryErrorData, Message } from "@/lib/types"
import ChartRenderer from "./ChartRenderer"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { BrainCircuit, FileText, AlertCircle, Terminal } from "lucide-react"

export function ChartWidget({ widgetData }: { widgetData: QuerySuccessData }) {
  const { chart_info, data, insight, summary } = widgetData;
  return (
    <div className="flex flex-col gap-6">
        <Card className="h-full flex flex-col bg-card/80 border-white/10 backdrop-blur-sm shadow-2xl shadow-black/20">
            <CardHeader>
                <CardTitle className="text-white">{chart_info.title}</CardTitle>
                <CardDescription className="text-white/60">{chart_info.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow h-[350px]">
                <ChartRenderer chartInfo={chart_info} data={data} />
            </CardContent>
        </Card>
        <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-card/80 border-white/10 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Insight</CardTitle>
                    <BrainCircuit className="h-4 w-4 text-white/50" />
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-white/80">{insight}</p>
                </CardContent>
            </Card>
            <Card className="bg-card/80 border-white/10 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Data Summary</CardTitle>
                    <FileText className="h-4 w-4 text-white/50" />
                </CardHeader>
                <CardContent className="text-sm text-white/80 space-y-1">
                    <p>Rows: <span className="font-semibold text-white">{summary.row_count}</span></p>
                    <p>Columns: <span className="font-semibold text-white">{summary.column_count}</span></p>
                    <p className="truncate text-white/60" title={summary.columns.join(", ")}>
                        ({summary.columns.join(", ")})
                    </p>
                </CardContent>
            </Card>
        </div>
    </div>
  )
}

export function ErrorWidget({ error, query, queryErrorData }: { error: string; query: string; queryErrorData?: QueryErrorData; }) {
  return (
    <Card className="bg-destructive/10 border-destructive/50">
        <CardHeader>
            <div className="flex items-center gap-3">
                <AlertCircle className="h-6 w-6 text-destructive"/>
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
        <div className="animate-fade-in">
          <div className="flex flex-col gap-6">
            <Card className="h-full flex flex-col bg-card/80 border-white/10">
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent className="h-[350px]">
                <Skeleton className="h-full w-full" />
              </CardContent>
            </Card>
            <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-card/80 border-white/10">
                    <CardHeader>
                        <Skeleton className="h-5 w-20" />
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </CardContent>
                </Card>
                <Card className="bg-card/80 border-white/10">
                    <CardHeader>
                        <Skeleton className="h-5 w-28" />
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-4 w-1/2" />
                    </CardContent>
                </Card>
            </div>
          </div>
        </div>
      )
}

// Keep this export to avoid breaking changes, even though it's not used in the new flow.
export function MessageItem({ message }: { message: Message }) {
    return null;
}
