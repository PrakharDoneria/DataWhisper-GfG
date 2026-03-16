"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UploadCloud } from "lucide-react"

export default function Welcome() {
  return (
    <div className="flex h-full items-center justify-center p-4">
      <Card className="w-full max-w-lg text-center shadow-lg">
        <CardHeader>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <UploadCloud className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="mt-4 text-2xl font-bold text-primary">
            Welcome to DataWhisper
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Get started by uploading your CSV file. Then, ask questions in natural language to generate insights and visualizations from your data.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
