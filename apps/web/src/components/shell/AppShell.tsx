"use client";

import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { TopBar } from "./TopBar";
import { CommandPalette } from "./CommandPalette";
import { KeyboardShortcuts } from "./KeyboardShortcuts";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-background text-on-background">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:ml-64 min-h-screen pb-20 lg:pb-0">
        <TopBar />
        <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">{children}</main>
      </div>
      <BottomNav />
      <CommandPalette />
      <KeyboardShortcuts />
    </div>
  );
}
