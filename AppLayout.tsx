import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  Bot, 
  StickyNote, 
  BarChart3, 
  Settings as SettingsIcon,
  Search,
  Bell,
  Menu,
  Timer
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, shortcut: "g+d" },
  { href: "/ai", label: "Nexus AI", icon: Bot, shortcut: "g+a" },
  { href: "/notes", label: "Notes", icon: StickyNote, shortcut: "g+n" },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showPomodoro, setShowPomodoro] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey && e.key === "k") {
        e.preventDefault();
        // open search modal
      }
      if (e.key === "g") {
        const nextKey = (ev: KeyboardEvent) => {
          if (ev.key === "d") setLocation("/dashboard");
          if (ev.key === "a") setLocation("/ai");
          if (ev.key === "n") setLocation("/notes");
          document.removeEventListener("keydown", nextKey);
        };
        document.addEventListener("keydown", nextKey);
        setTimeout(() => document.removeEventListener("keydown", nextKey), 1000);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setLocation]);

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Sidebar */}
      <motion.aside 
        initial={{ width: 260 }}
        animate={{ width: isSidebarOpen ? 260 : 72 }}
        className="flex flex-col border-r border-border bg-sidebar glass z-20"
      >
        <div className="h-16 flex items-center px-4 border-b border-border justify-between">
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-bold text-xl tracking-tight text-white flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full glow" />
                </div>
                NexusAI
              </motion.div>
            )}
          </AnimatePresence>
          <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-muted-foreground hover:text-white">
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        <nav className="flex-1 py-6 flex flex-col gap-2 px-3">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 ${isActive ? 'bg-primary/10 text-primary glow border border-primary/20' : 'text-muted-foreground hover:bg-white/5 hover:text-white'}`}>
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
                  <AnimatePresence>
                    {isSidebarOpen && (
                      <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: "auto" }} exit={{ opacity: 0, width: 0 }} className="font-medium whitespace-nowrap">
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {isSidebarOpen && item.shortcut && (
                    <span className="ml-auto text-xs text-muted-foreground bg-white/5 px-1.5 py-0.5 rounded border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.shortcut}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-border">
          <Button onClick={() => setShowPomodoro(!showPomodoro)} variant="outline" className="w-full justify-center gap-2 border-white/10 bg-white/5 hover:bg-white/10 text-white">
            <Timer className="w-4 h-4" />
            {isSidebarOpen && <span>Focus Timer</span>}
          </Button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-background relative overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-border glass z-10 sticky top-0">
          <div className="flex-1 flex items-center max-w-md">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search anything... (Cmd+K)" 
                className="w-full bg-input/50 border border-white/10 rounded-full pl-10 pr-4 py-1.5 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary/50 transition-all glow group-hover:bg-input/80"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative hover:bg-white/5 text-muted-foreground hover:text-white">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full glow" />
            </Button>
            <Avatar className="border border-white/10 cursor-pointer hover:ring-2 ring-primary/50 transition-all">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>NX</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={location}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Pomodoro Widget (Floating) */}
      <AnimatePresence>
        {showPomodoro && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-6 right-6 w-64 glass p-4 rounded-xl shadow-2xl z-50 border border-primary/20"
            drag
            dragConstraints={{ left: -800, right: 0, top: -600, bottom: 0 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-semibold text-white flex items-center gap-2">
                <Timer className="w-4 h-4 text-primary" /> Focus Session
              </h4>
              <Button variant="ghost" size="icon" onClick={() => setShowPomodoro(false)} className="h-6 w-6">
                &times;
              </Button>
            </div>
            <div className="flex flex-col items-center justify-center py-4 relative">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="60" className="stroke-white/10" strokeWidth="8" fill="none" />
                <motion.circle 
                  cx="64" cy="64" r="60" 
                  className="stroke-primary drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]" 
                  strokeWidth="8" fill="none" 
                  strokeDasharray="377" 
                  strokeDashoffset="90" 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold tracking-tighter gradient-text">25:00</span>
                <span className="text-xs text-muted-foreground">Focus</span>
              </div>
            </div>
            <div className="flex justify-center gap-2 mt-4">
              <Button size="sm" variant="secondary" className="bg-white/10 hover:bg-white/20">Start</Button>
              <Button size="sm" variant="ghost">Skip</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
