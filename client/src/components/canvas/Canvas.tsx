import { useState } from "react";
import { 
  FolderOpen, 
  Type, 
  Image as ImageIcon, 
  Video, 
  MessageSquare,
  Sparkles
} from "lucide-react";
import { Node } from "./Node";
import { FloatingToolbar } from "./FloatingToolbar";

export function Canvas() {
  const [nodes, setNodes] = useState<Array<{ id: string; type: "text" | "image-generator"; x: number; y: number }>>([]);
  
  const addNode = (type: "text" | "image-generator") => {
    // Add slightly offset from center or random position near center
    const x = window.innerWidth / 2 - 200 + (Math.random() * 40 - 20);
    const y = window.innerHeight / 2 - 200 + (Math.random() * 40 - 20);
    setNodes([...nodes, { id: Math.random().toString(36).substr(2, 9), type, x, y }]);
  };

  const deleteNode = (id: string) => {
    setNodes(nodes.filter(n => n.id !== id));
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-background bg-dot-pattern">
      <FloatingToolbar />
      
      {/* Empty State / Dashboard */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
          <div className="relative w-[600px] h-[600px] flex items-center justify-center">
            {/* Dotted Circle Effect */}
            <div className="absolute inset-0 rounded-full border border-dashed border-white/5 animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-10 rounded-full border border-dashed border-white/5 animate-[spin_40s_linear_infinite_reverse]" />
            <div className="absolute inset-20 rounded-full border border-dashed border-white/5 animate-[spin_30s_linear_infinite]" />
            
            <div className="relative z-20 text-center pointer-events-auto">
              <h2 className="text-xl font-medium text-foreground mb-2">Your space is ready</h2>
              <p className="text-muted-foreground text-sm mb-8">Choose your first node and start creating</p>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => addNode('text')}
                  className="group flex flex-col items-center justify-center w-24 h-24 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 transition-all"
                >
                  <FolderOpen className="w-6 h-6 text-zinc-400 mb-3 group-hover:text-white" />
                  <span className="text-xs text-zinc-400 group-hover:text-white">Media</span>
                </button>
                
                <button 
                  onClick={() => addNode('text')}
                  className="group flex flex-col items-center justify-center w-24 h-24 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 transition-all"
                >
                  <Type className="w-6 h-6 text-emerald-500 mb-3" />
                  <span className="text-xs text-zinc-400 group-hover:text-white">Text</span>
                </button>

                <button 
                  onClick={() => addNode('image-generator')}
                  className="group flex flex-col items-center justify-center w-24 h-24 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 transition-all"
                >
                  <ImageIcon className="w-6 h-6 text-purple-500 mb-3" />
                  <span className="text-xs text-zinc-400 group-hover:text-white">Image Gen</span>
                </button>

                <button 
                  onClick={() => addNode('image-generator')}
                  className="group flex flex-col items-center justify-center w-24 h-24 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 transition-all"
                >
                  <Video className="w-6 h-6 text-pink-500 mb-3" />
                  <span className="text-xs text-zinc-400 group-hover:text-white">Video Gen</span>
                </button>

                <button 
                  onClick={() => addNode('text')}
                  className="group flex flex-col items-center justify-center w-24 h-24 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 transition-all"
                >
                  <Sparkles className="w-6 h-6 text-emerald-400 mb-3" />
                  <span className="text-xs text-zinc-400 group-hover:text-white">Assistant</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Nodes Layer */}
      <div className="absolute inset-0 z-0">
        {nodes.map(node => (
          <Node 
            key={node.id} 
            id={node.id} 
            type={node.type} 
            initialPos={{ x: node.x, y: node.y }} 
            onDelete={deleteNode}
          />
        ))}
      </div>
    </div>
  );
}
