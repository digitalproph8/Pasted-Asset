import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { Canvas } from "@/components/canvas/Canvas";

export default function Home() {
  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col relative">
        <TopBar />
        <main className="flex-1 relative pt-14">
          <Canvas />
        </main>
      </div>
    </div>
  );
}
