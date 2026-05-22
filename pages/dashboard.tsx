import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock, Flame, TrendingUp, Sparkles, Plus, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const MOCK_TASKS = [
  { id: 1, title: "Ship NexusAI landing page", status: "Done", tag: "Engineering", priority: "High" },
  { id: 2, title: "Review Q3 marketing metrics", status: "In Progress", tag: "Growth", priority: "Medium" },
  { id: 3, title: "1:1 with Design Team", status: "Todo", tag: "Management", priority: "High" },
  { id: 4, title: "Write technical spec for v2.0", status: "Todo", tag: "Engineering", priority: "Low" },
];

const COLUMNS = ["Todo", "In Progress", "Done"];

export default function Dashboard() {
  const [tasks, setTasks] = useState(MOCK_TASKS);

  const completedCount = tasks.filter(t => t.status === "Done").length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100) || 0;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-8 relative overflow-hidden"
      >
        <div className="absolute right-0 top-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="relative z-10 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Good morning, Commander.</h1>
            <p className="text-muted-foreground text-lg">You have {tasks.length - completedCount} tasks remaining today. Let's make it count.</p>
          </div>
          <div className="hidden md:flex gap-4">
            <div className="bg-black/40 border border-white/10 rounded-xl p-4 text-center backdrop-blur-md">
              <div className="text-2xl font-bold text-white flex items-center justify-center gap-2">
                <Flame className="w-5 h-5 text-orange-500" /> 14
              </div>
              <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-1">Day Streak</div>
            </div>
            <div className="bg-black/40 border border-white/10 rounded-xl p-4 text-center backdrop-blur-md">
              <div className="text-2xl font-bold text-white flex items-center justify-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-500" /> 92
              </div>
              <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-1">Focus Score</div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Kanban Board */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="xl:col-span-2 space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary" /> Task Board
            </h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="font-bold text-white">{progressPercent}%</span> Completed
              </div>
              <Button size="sm" className="bg-white/10 hover:bg-white/20 text-white border-white/10">
                <Plus className="w-4 h-4 mr-1" /> Add Task
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {COLUMNS.map((col, colIndex) => (
              <div key={col} className="glass rounded-xl p-4 border-white/10 bg-black/20 flex flex-col h-[500px]">
                <h3 className="font-bold text-white mb-4 flex items-center justify-between">
                  {col}
                  <span className="text-xs bg-white/10 px-2 py-0.5 rounded text-muted-foreground">
                    {tasks.filter(t => t.status === col).length}
                  </span>
                </h3>
                <div className="flex-1 overflow-y-auto space-y-3 hide-scrollbar">
                  {tasks.filter(t => t.status === col).map((task, i) => (
                    <motion.div 
                      key={task.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + (i * 0.05) }}
                      className="bg-black/40 border border-white/10 rounded-lg p-3 hover:border-primary/50 transition-all cursor-pointer group"
                    >
                      <h4 className={`font-medium mb-2 ${task.status === 'Done' ? 'line-through text-muted-foreground' : 'text-white'}`}>
                        {task.title}
                      </h4>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-muted-foreground font-medium">
                          {task.tag}
                        </span>
                        {task.priority === 'High' && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 font-medium flex items-center gap-1">
                            <Flame className="w-3 h-3" /> High
                          </span>
                        )}
                      </div>
                    </motion.div>
                  ))}
                  {tasks.filter(t => t.status === col).length === 0 && (
                    <div className="h-24 border border-dashed border-white/10 rounded-lg flex items-center justify-center text-muted-foreground text-sm">
                      Drop tasks here
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Sidebar Insights */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* AI Panel */}
          <Card className="glass border-primary/30 bg-primary/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-blue-500" />
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" /> AI Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                You're most productive between 9AM and 11AM. I suggest scheduling your deep work block now before your 1PM meeting.
              </p>
              <Button size="sm" className="w-full bg-primary hover:bg-primary/90 glow">
                Schedule Deep Work
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming */}
          <Card className="glass border-white/10 bg-black/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-muted-foreground" /> Upcoming Deadlines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-red-500/10 border border-red-500/20 flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-red-500">OCT</span>
                  <span className="text-lg font-black text-red-400">12</span>
                </div>
                <div>
                  <h4 className="text-white font-medium">Q3 Board Presentation</h4>
                  <p className="text-xs text-muted-foreground mt-1">Tomorrow at 2:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-blue-500">OCT</span>
                  <span className="text-lg font-black text-blue-400">15</span>
                </div>
                <div>
                  <h4 className="text-white font-medium">Launch NexusOS v2.0</h4>
                  <p className="text-xs text-muted-foreground mt-1">In 4 days</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
