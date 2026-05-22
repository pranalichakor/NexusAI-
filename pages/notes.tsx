import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Plus, Tag, Calendar, LayoutGrid, List } from "lucide-react";
import { Input } from "@/components/ui/input";

const MOCK_NOTES = [
  { id: 1, title: "Q3 Planning Strategy", excerpt: "Need to focus on the enterprise adoption rates...", date: "Oct 12", tags: ["Strategy", "Planning"] },
  { id: 2, title: "Engineering Sync", excerpt: "Frontend latency issues resolved. Moving on to...", date: "Oct 11", tags: ["Meeting"] },
  { id: 3, title: "Product Ideas", excerpt: "What if we integrated AI directly into the kanban...", date: "Oct 09", tags: ["Ideation"] },
];

export default function Notes() {
  const [activeNote, setActiveNote] = useState(MOCK_NOTES[0]);

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6">
      {/* Sidebar List */}
      <div className="w-1/3 flex flex-col glass rounded-2xl border-white/10 bg-black/40 overflow-hidden">
        <div className="p-4 border-b border-white/10 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-bold text-xl text-white">Notes</h2>
            <div className="flex gap-2 text-muted-foreground">
              <List className="w-5 h-5 cursor-pointer hover:text-white" />
              <LayoutGrid className="w-5 h-5 cursor-pointer hover:text-white" />
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input className="w-full bg-black/50 border-white/10 pl-9 text-white" placeholder="Search notes..." />
          </div>
        </div>
        <div className="flex-1 overflow-auto p-3 space-y-2">
          {MOCK_NOTES.map(note => (
            <motion.div 
              key={note.id}
              onClick={() => setActiveNote(note)}
              className={`p-4 rounded-xl cursor-pointer transition-all border ${activeNote.id === note.id ? 'bg-primary/10 border-primary/30 glow' : 'bg-transparent border-transparent hover:bg-white/5 hover:border-white/10'}`}
            >
              <h3 className={`font-bold mb-1 truncate ${activeNote.id === note.id ? 'text-primary' : 'text-white'}`}>{note.title}</h3>
              <p className="text-sm text-muted-foreground truncate mb-3">{note.excerpt}</p>
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground flex items-center gap-1"><Calendar className="w-3 h-3" /> {note.date}</span>
                <div className="flex gap-1">
                  {note.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded bg-white/10 text-gray-300 font-medium">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 glass rounded-2xl border-white/10 bg-black/40 flex flex-col overflow-hidden">
        <div className="h-14 border-b border-white/10 px-6 flex items-center justify-end gap-4 bg-white/5">
          <span className="text-xs font-medium text-muted-foreground bg-white/5 px-2 py-1 rounded">Autosaved</span>
          <button className="text-muted-foreground hover:text-white"><Tag className="w-4 h-4" /></button>
        </div>
        <div className="flex-1 p-10 overflow-auto">
          <input 
            value={activeNote.title}
            className="w-full bg-transparent border-none text-4xl font-extrabold text-white focus:outline-none mb-6"
            readOnly
          />
          <textarea 
            className="w-full h-full bg-transparent border-none text-lg text-gray-300 focus:outline-none resize-none leading-relaxed"
            defaultValue={`# Introduction\n\nThis is a rich text editor placeholder. The idea here is that you can type smoothly and everything looks beautiful.\n\n## Next Steps\n- Build out actual markdown support\n- Add DND blocks\n- Enjoy life`}
          />
        </div>
      </div>
    </div>
  );
}
