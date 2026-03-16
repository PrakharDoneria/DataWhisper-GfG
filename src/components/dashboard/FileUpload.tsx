"use client"

import { useState, useRef, type ChangeEvent, type FormEvent } from "react"
import { Upload, File, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { uploadData } from "@/app/services/api"
import type { UploadSuccessData } from "@/lib/types"

interface FileUploadProps {
  onUploadSuccess: (data: UploadSuccessData) => void
  disabled: boolean
}

export function FileUpload({ onUploadSuccess, disabled }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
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
    const response = await uploadData(file)
    setIsUploading(false)

    if (response.success && response.data) {
      toast({
        title: "Upload Successful",
        description: response.data.message,
      })
      onUploadSuccess(response.data)
      setFile(null); // Clear the file after successful upload
    } else {
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: response.error,
      })
    }
  }
  
  const triggerFileSelect = () => fileInputRef.current?.click();

  return (
    <Card className="w-full">
      <CardContent className="p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div
            className="flex justify-center w-full rounded-md border-2 border-dashed border-border px-6 py-10 cursor-pointer hover:border-primary transition-colors"
            onClick={triggerFileSelect}
            onDrop={(e) => {
              e.preventDefault();
              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                setFile(e.dataTransfer.files[0]);
              }
            }}
            onDragOver={(e) => e.preventDefault()}
          >
            <div className="text-center">
              <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-2 text-sm text-muted-foreground">
                <span className="font-semibold text-primary">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-muted-foreground">CSV files only</p>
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
            <div className="flex items-center justify-between rounded-md border bg-secondary/50 p-2 text-sm">
                <div className="flex items-center gap-2 truncate">
                    <File className="h-4 w-4 flex-shrink-0"/>
                    <span className="truncate">{file.name}</span>
                </div>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleRemoveFile}>
                    <X className="h-4 w-4"/>
                </Button>
            </div>
          )}

          <Button type="submit" className="w-full" disabled={!file || isUploading || disabled}>
            {isUploading ? (
              <Loader2 className="animate-spin" />
            ) : (
              "Upload & Analyze"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
