"use client"

import { useState, useRef, type ChangeEvent, type FormEvent } from "react"
import { Upload, File, X, Loader2, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { uploadData } from "@/app/services/api"
import type { UploadSuccessData } from "@/lib/types"
import { cn } from "@/lib/utils"

interface FileUploadProps {
  onUploadSuccess: (data: UploadSuccessData) => void
  disabled: boolean
}

export function FileUpload({ onUploadSuccess, disabled }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files && files[0]) {
      if (files[0].type !== "text/csv") {
        toast({
          variant: "destructive",
          title: "Invalid File Type",
          description: "Only CSV files are supported.",
        })
        return
      }
      setFile(files[0])
      setIsSuccess(false)
    }
  }

  const handleRemoveFile = () => {
    setFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!file) {
      toast({
        variant: "destructive",
        title: "No File Selected",
        description: "Please select a CSV file to upload.",
      })
      return
    }

    setIsUploading(true)
    setIsSuccess(false)
    const response = await uploadData(file)
    setIsUploading(false)

    if (response.success && response.data) {
      toast({
        title: "Upload Successful",
        description: `${response.data.rows_loaded} rows loaded.`,
      })
      onUploadSuccess(response.data)
      setFile(null)
      setIsSuccess(true)
      setTimeout(() => setIsSuccess(false), 2000)
    } else {
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: response.error,
      })
    }
  }
  
  const triggerFileSelect = () => !isUploading && !disabled && fileInputRef.current?.click();

  return (
    <Card className="w-full bg-card/50 border-white/10">
        <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2"><Upload className="w-5 h-5 text-primary"/> Upload Data</CardTitle>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
            <div
                className={cn(
                "flex justify-center w-full rounded-lg border-2 border-dashed border-white/20 px-6 py-10 transition-colors",
                (isUploading || disabled) ? "cursor-not-allowed opacity-50" : "cursor-pointer",
                dragOver ? "border-primary bg-primary/10" : "hover:border-primary/70",
                isSuccess && !file && "border-accent"
                )}
                onClick={triggerFileSelect}
                onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                    handleFileChange({ target: { files: e.dataTransfer.files } } as any);
                }
                }}
                onDragOver={(e) => {e.preventDefault(); setDragOver(true);}}
                onDragLeave={(e) => {e.preventDefault(); setDragOver(false);}}
            >
                <div className="text-center">
                <Upload className="mx-auto h-10 w-10 text-white/40" />
                <p className="mt-2 text-sm text-white/60">
                    <span className="font-semibold text-primary">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-white/40">CSV files only</p>
                <input
                    ref={fileInputRef}
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                    accept=".csv"
                    onChange={handleFileChange}
                    disabled={isUploading || disabled}
                />
                </div>
            </div>
            
            {file && (
                <div className="flex items-center justify-between rounded-md border border-white/10 bg-secondary/50 p-2 text-sm animate-fade-in">
                    <div className="flex items-center gap-2 truncate">
                        <File className="h-4 w-4 flex-shrink-0 text-primary"/>
                        <span className="truncate text-white/90">{file.name}</span>
                    </div>
                    <Button variant="ghost" size="icon" type="button" className="h-6 w-6 text-white/50 hover:text-white" onClick={handleRemoveFile}>
                        <X className="h-4 w-4"/>
                    </Button>
                </div>
            )}

            <Button type="submit" className="w-full transition-transform active:scale-[0.98] bg-primary hover:bg-primary/90 text-white" disabled={!file || isUploading || disabled}>
                {isUploading ? (
                <Loader2 className="animate-spin" />
                ) : isSuccess ? (
                <span className="flex items-center gap-2"><CheckCircle /> Success!</span>
                ) : (
                "Upload & Analyze"
                )}
            </Button>
            </form>
        </CardContent>
    </Card>
  )
}
