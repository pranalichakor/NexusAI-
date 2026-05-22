import { motion } from "framer-motion";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { name: 'Mon', focus: 4, tasks: 12 },
  { name: 'Tue', focus: 6, tasks: 18 },
  { name: 'Wed', focus: 5, tasks: 15 },
  { name: 'Thu', focus: 8, tasks: 22 },
  { name: 'Fri', focus: 7, tasks: 20 },
  { name: 'Sat', focus: 3, tasks: 8 },
  { name: 'Sun', focus: 2, tasks: 5 },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white tracking-tight">Analytics & Trends</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass border-white/10 bg-black/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Focus Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold text-white">35h 20m</div>
            <p className="text-sm text-green-400 mt-1 flex items-center gap-1">+12% from last week</p>
          </CardContent>
        </Card>
        
        <Card className="glass border-white/10 bg-black/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Tasks Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold text-white">100</div>
            <p className="text-sm text-green-400 mt-1 flex items-center gap-1">+5% from last week</p>
          </CardContent>
        </Card>

        <Card className="glass border-white/10 bg-black/40">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Productivity Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold text-primary drop-shadow-[0_0_10px_rgba(139,92,246,0.8)]">94</div>
            <p className="text-sm text-muted-foreground mt-1">Top 5% of users</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass border-white/10 bg-black/40 col-span-1">
          <CardHeader>
            <CardTitle className="text-lg text-white">Focus Time Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} axisLine={false} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="focus" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorFocus)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass border-white/10 bg-black/40 col-span-1">
          <CardHeader>
            <CardTitle className="text-lg text-white">Tasks Velocity</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barSize={30}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} axisLine={false} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', borderRadius: '8px' }} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                <Bar dataKey="tasks" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
