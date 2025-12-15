import { useState, useRef } from "react";
import { motion, useDragControls } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MoreHorizontal, Play, Trash2, Image as ImageIcon, Copy } from "lucide-react";

interface NodeProps {
  id: string;
  type: "text" | "image-generator";
  initialPos: { x: number; y: number };
  onDelete: (id: string) => void;
}

export function Node({ id, type, initialPos, onDelete }: NodeProps) {
  const dragControls = useDragControls();
  const [isHovered, setIsHovered] = useState(false);
  const [prompt, setPrompt] = useState("");

  return (
    <motion.div
      drag
      dragControls={dragControls}
      dragMomentum={false}
      initial={initialPos}
      className="absolute"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`
        relative group rounded-xl border bg-card shadow-lg overflow-hidden w-[400px] transition-colors duration-200
        ${isHovered ? 'border-primary shadow-primary/20' : 'border-border'}
      `}>
        {/* Node Header */}
        <div 
          className="h-9 px-3 flex items-center justify-between border-b border-border bg-card/50 cursor-grab active:cursor-grabbing select-none"
          onPointerDown={(e) => dragControls.start(e)}
        >
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            {type === "text" ? (
              <>
                <div className="w-2 h-2 rounded bg-emerald-500" />
                <span>Text #{id.slice(0, 4)}</span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 rounded bg-purple-500" />
                <span>Image Generator #{id.slice(0, 4)}</span>
              </>
            )}
          </div>
          
          {/* Header Actions */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-foreground">
              <Play className="h-3 w-3" />
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive" onClick={() => onDelete(id)}>
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* Node Content */}
        <div className="p-1">
          {type === "text" ? (
            <div className="p-2">
              <Textarea 
                placeholder="Type something..." 
                className="min-h-[100px] resize-none border-none bg-transparent focus-visible:ring-0 px-0 text-sm"
              />
            </div>
          ) : (
            <div className="flex flex-col h-[360px]">
              <div className="flex-1 bg-black/40 rounded-lg m-1 border border-white/5 flex items-center justify-center text-muted-foreground text-xs">
                {prompt ? "Generating..." : "Describe the image you want to generate..."}
              </div>
              <div className="p-2 flex gap-2">
                <div className="relative flex-1">
                  <input 
                    type="text" 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the image you want to generate..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-3 pr-10 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary"
                  />
                  <Button size="icon" className="absolute right-1 top-1 h-6 w-6 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-400">
                    <ImageIcon className="h-3 w-3" />
                  </Button>
                </div>
                <div className="flex gap-1">
                  <Button variant="outline" size="sm" className="h-8 px-2 text-[10px] bg-zinc-900 border-zinc-800 text-zinc-400">
                    1:1
                  </Button>
                  <Button size="icon" className="h-8 w-8 rounded-lg bg-primary text-primary-foreground">
                    <Play className="h-3 w-3 fill-current" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Connection Handles */}
      <div className="absolute top-1/2 -left-1.5 w-3 h-3 rounded-full bg-border border border-background hover:bg-primary transition-colors cursor-crosshair" />
      <div className="absolute top-1/2 -right-1.5 w-3 h-3 rounded-full bg-border border border-background hover:bg-primary transition-colors cursor-crosshair" />
    </motion.div>
  );
}
