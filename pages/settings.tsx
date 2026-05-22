import { User, Palette, Bell, Link as LinkIcon, Keyboard } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Settings() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your NexusAI preferences and integrations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Settings Nav */}
        <div className="space-y-2">
          {[
            { icon: User, label: "Profile", active: true },
            { icon: Palette, label: "Appearance" },
            { icon: Bell, label: "Notifications" },
            { icon: LinkIcon, label: "Integrations" },
            { icon: Keyboard, label: "Shortcuts" },
          ].map((item, i) => (
            <button key={i} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${item.active ? 'bg-primary/20 text-primary border border-primary/30 glow' : 'text-muted-foreground hover:bg-white/5 hover:text-white'}`}>
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="col-span-3 space-y-6">
          <Card className="glass border-white/10 bg-black/40">
            <CardHeader>
              <CardTitle className="text-white">Profile</CardTitle>
              <CardDescription className="text-muted-foreground">Update your personal details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center text-primary text-2xl font-bold glow">
                  NX
                </div>
                <div>
                  <Button variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10 mb-2">Upload Photo</Button>
                  <p className="text-xs text-muted-foreground">JPG, GIF or PNG. 1MB max.</p>
                </div>
              </div>
              
              <div className="grid gap-2">
                <label className="text-sm font-medium text-white">Full Name</label>
                <input className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary/50" defaultValue="Commander Shepard" />
              </div>
              
              <div className="grid gap-2">
                <label className="text-sm font-medium text-white">Email</label>
                <input className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary/50" defaultValue="commander@nexus.ai" />
              </div>
              
              <div className="pt-4 flex justify-end">
                <Button className="bg-primary hover:bg-primary/90 text-white glow">Save Changes</Button>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass border-white/10 bg-black/40">
            <CardHeader>
              <CardTitle className="text-white">Danger Zone</CardTitle>
              <CardDescription className="text-muted-foreground">Irreversible actions.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="destructive" className="bg-red-500/20 text-red-500 hover:bg-red-500/30 hover:text-red-400 border border-red-500/50">
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
