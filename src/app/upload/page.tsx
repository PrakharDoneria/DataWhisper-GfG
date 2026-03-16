'use client';
import { FileUpload } from "@/components/dashboard/FileUpload";
import PageTitle from "@/components/PageTitle";
import { Upload } from "lucide-react";
import { useAppContext } from "@/contexts/AppContext";
import { useRouter } from "next/navigation";

export default function UploadPage() {
    const { setUploadedData } = useAppContext();
    const router = useRouter();

    return (
        <div>
            <PageTitle 
                icon={Upload}
                title="Upload Your Data"
                subtitle="Upload a CSV file to begin your analysis. The system will automatically detect the schema."
            />
            <div className="max-w-xl mx-auto">
                <FileUpload 
                    onUploadSuccess={(data) => {
                        setUploadedData(data);
                        // Redirect to dashboard after successful upload
                        setTimeout(() => router.push('/'), 1000);
                    }}
                    disabled={false}
                />
            </div>
        </div>
    )
}
