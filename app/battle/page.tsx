// /app/battle/page.tsx
"use client";

import TypingGame from "./TypingGame";

export default function BattlePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white font-mono p-4">
      <TypingGame />
    </main>
  );
}
