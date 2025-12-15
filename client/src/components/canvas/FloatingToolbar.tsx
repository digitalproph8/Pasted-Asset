import { 
  Type, 
  Image as ImageIcon, 
  Video, 
  MessageSquare, 
  Plus,
  MousePointer2,
  Hand,
  Crop,
  MessageCircle,
  Undo2,
  Redo2,
  Settings,
  FolderOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function FloatingToolbar() {
  const tools = [
    { icon: Plus, label: "Add" },
    { icon: MousePointer2, label: "Select", active: true },
    { icon: Hand, label: "Pan" },
    { icon: Crop, label: "Crop" },
    { icon: MessageCircle, label: "Comment" },
    { separator: true },
    { icon: Undo2, label: "Undo" },
    { icon: Redo2, label: "Redo" },
    { separator: true },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <div className="fixed left-[300px] top-1/2 -translate-y-1/2 z-20 flex flex-col gap-1 p-1 bg-zinc-900/90 backdrop-blur-md border border-white/10 rounded-full shadow-2xl">
      <TooltipProvider delayDuration={0}>
        {tools.map((tool, i) => (
          tool.separator ? (
            <div key={`sep-${i}`} className="h-px w-6 bg-white/10 mx-auto my-1" />
          ) : (
            <Tooltip key={i}>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-9 w-9 rounded-full ${tool.active ? 'bg-white text-black hover:bg-white/90' : 'text-zinc-400 hover:text-white hover:bg-white/10'}`}
                >
                  {tool.icon && <tool.icon className="h-4 w-4" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right" className="bg-zinc-900 text-white border-zinc-800">
                <p>{tool.label}</p>
              </TooltipContent>
            </Tooltip>
          )
        ))}
      </TooltipProvider>
    </div>
  );
}
