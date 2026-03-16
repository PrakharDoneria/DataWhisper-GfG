import PageTitle from "@/components/PageTitle";
import { Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div>
      <PageTitle 
        icon={Settings}
        title="Settings"
        subtitle="Manage your application settings and preferences."
      />
      <Card className="bg-card/50 border-white/10">
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-white/60">
            This is a placeholder for future settings and configurations.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
