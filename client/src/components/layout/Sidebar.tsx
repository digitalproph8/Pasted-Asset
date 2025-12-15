import { useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  Home, 
  Sparkles, 
  Image as ImageIcon, 
  Users, 
  Clock, 
  FolderOpen, 
  Search, 
  MoreHorizontal,
  ChevronDown,
  LayoutGrid,
  Video,
  MessageSquare,
  Music,
  User,
  Settings
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: "Home", href: "/home" },
    { icon: Sparkles, label: "AI Suite", href: "/ai-suite" },
    { icon: ImageIcon, label: "Stock", href: "/stock" },
    { icon: Users, label: "Community", href: "/community" },
  ];

  const pinnedItems = [
    { icon: ImageIcon, label: "Image Generator", href: "/image-generator" },
    { icon: Video, label: "Video Generator", href: "/video-generator" },
    { icon: MessageSquare, label: "Assistant", href: "/assistant" },
    { icon: LayoutGrid, label: "Spaces", href: "/", isNew: true },
    { icon: LayoutGrid, label: "All tools", href: "/tools" },
  ];

  return (
    <div className="w-[280px] h-screen bg-sidebar border-r border-sidebar-border flex flex-col text-sidebar-foreground">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-foreground">
          <span className="text-xl">FREEPIK</span>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <LayoutGrid className="h-4 w-4" />
        </Button>
      </div>

      {/* Workspace Selector */}
      <div className="px-3 pb-4">
        <Button variant="outline" className="w-full justify-between bg-sidebar-accent/50 border-sidebar-border hover:bg-sidebar-accent text-foreground">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-orange-500 rounded-sm flex items-center justify-center text-[10px] text-white font-bold">P</div>
            <span>Personal</span>
          </div>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </div>

      <ScrollArea className="flex-1 px-3">
        {/* Main Nav */}
        <div className="space-y-1 mb-6">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors cursor-pointer",
                  location === item.href
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    : "hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Pinned */}
        <div className="mb-2 px-3 text-xs font-medium text-sidebar-foreground/70 uppercase tracking-wider">
          Pinned
        </div>
        <div className="space-y-1 mb-6">
          {pinnedItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors cursor-pointer group",
                  location === item.href
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    : "hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                <span className="flex-1">{item.label}</span>
                {item.isNew && (
                  <span className="px-1.5 py-0.5 rounded-sm bg-primary/20 text-primary text-[10px] font-semibold">New</span>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* History */}
        <div className="space-y-1">
          <Link href="/history">
            <div className="flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors hover:bg-sidebar-accent/50 cursor-pointer">
              <Clock className="h-4 w-4" />
              <span>History</span>
            </div>
          </Link>
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="p-3 border-t border-sidebar-border space-y-2">
        <div className="bg-sidebar-accent/50 rounded-lg p-3">
          <div className="font-medium text-sm text-foreground mb-1">Get a plan</div>
          <div className="text-xs text-muted-foreground mb-2">Unlock more features</div>
          <div className="flex items-center justify-between">
            <div className="flex -space-x-2">
              <div className="w-5 h-5 rounded-full bg-blue-500" />
              <div className="w-5 h-5 rounded-full bg-purple-500" />
              <div className="w-5 h-5 rounded-full bg-green-500" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
              <span className="text-xs">?</span>
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
              <Users className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
