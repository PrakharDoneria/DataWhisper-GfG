import type { LucideIcon } from "lucide-react";

interface PageTitleProps {
    icon: LucideIcon;
    title: string;
    subtitle: string;
}

export default function PageTitle({ icon: Icon, title, subtitle }: PageTitleProps) {
    return (
        <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 border border-primary/20">
                    <Icon className="w-6 h-6 text-primary" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-white">{title}</h1>
            </div>
            <p className="text-white/60">{subtitle}</p>
        </div>
    )
}
