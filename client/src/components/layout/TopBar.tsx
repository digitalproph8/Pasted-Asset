import { ChevronRight, Share2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function TopBar() {
  return (
    <div className="h-14 border-b border-border bg-background/50 backdrop-blur-sm flex items-center justify-between px-4 fixed top-0 left-[280px] right-0 z-10">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="hover:text-foreground cursor-pointer transition-colors">AI Suite</span>
        <ChevronRight className="h-4 w-4" />
        <span className="hover:text-foreground cursor-pointer transition-colors">Personal</span>
        <ChevronRight className="h-4 w-4" />
        <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded text-xs font-medium">Spaces <span className="text-[10px] opacity-70">BETA</span></span>
        <ChevronRight className="h-4 w-4" />
        <div className="flex items-center gap-2 text-foreground font-medium">
          <div className="w-5 h-5 rounded-full bg-zinc-800 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-zinc-600" />
          </div>
          <span>Untitled Space</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="gap-2 bg-transparent border-zinc-800 hover:bg-zinc-800 text-white">
          <Share2 className="h-3.5 w-3.5" />
          Share
        </Button>
        <Avatar className="h-8 w-8 bg-purple-600">
          <AvatarFallback className="bg-purple-600 text-white text-xs">S</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
