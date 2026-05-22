import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Zap, Shield, Sparkles, Brain, Code, Globe, MessageSquare, BarChart3 } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full glass z-50 px-6 py-4 flex justify-between items-center">
        <div className="font-bold text-xl tracking-tight text-white flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full glow" />
          </div>
          NexusAI
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#bento" className="hover:text-white transition-colors">Platform</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Wall of Love</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </div>
        <div className="flex gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" className="text-white hover:bg-white/10">Log in</Button>
          </Link>
          <Link href="/dashboard">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground glow group">
              Get Started <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src="/hero-bg.png" alt="Hero background" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/80 to-background" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary mb-8 text-sm font-medium backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4" />
            NexusOS 2.0 is now live
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6 text-white"
          >
            Own Your Time. <br/>
            <span className="gradient-text">Command Your Future.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            The premium futuristic productivity suite for ambitious builders. 
            Stop tracking tasks and start multiplying your output with integrated AI.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/dashboard">
              <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-primary-foreground glow w-full sm:w-auto group">
                Enter the Cockpit <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/20 bg-white/5 hover:bg-white/10 text-white w-full sm:w-auto backdrop-blur-md">
              Watch Demo
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 border-y border-white/5 bg-black/40 relative z-10 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Hours Saved/Mo", value: "40+" },
            { label: "Active Builders", value: "100k+" },
            { label: "AI Insights", value: "2.4M" },
            { label: "Uptime", value: "99.99%" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">{stat.value}</div>
              <div className="text-muted-foreground font-medium uppercase tracking-wider text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bento Grid */}
      <section id="bento" className="py-32 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">An OS for your mind.</h2>
            <p className="text-xl text-muted-foreground">Everything you need, exactly where you expect it.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            <div className="md:col-span-2 glass rounded-3xl p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <Bot className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl font-bold text-white mb-3">Omnipresent AI</h3>
              <p className="text-muted-foreground max-w-sm text-lg">Your copilot lives in the sidebar, in your editor, and in your tasks. Context-aware and frighteningly fast.</p>
            </div>
            
            <div className="glass rounded-3xl p-8 relative overflow-hidden">
              <Zap className="w-12 h-12 text-yellow-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-3">Keyboard First</h3>
              <p className="text-muted-foreground">Cmd+K opens the universe. Never touch your mouse.</p>
            </div>
            
            <div className="glass rounded-3xl p-8 relative overflow-hidden">
              <Shield className="w-12 h-12 text-green-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-3">Local-First Speed</h3>
              <p className="text-muted-foreground">Instant loads. Zero latency. Physics-based motion.</p>
            </div>
            
            <div className="md:col-span-2 glass rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
              <BarChart3 className="w-12 h-12 text-blue-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-3">Deep Analytics</h3>
              <p className="text-muted-foreground max-w-sm text-lg">Visualize your productivity patterns. Github-style contribution graphs and focus heatmaps.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 bg-black text-center relative z-10">
        <div className="text-muted-foreground mb-4">© 2025 NexusAI Inc. The future is here.</div>
      </footer>
    </div>
  );
}
