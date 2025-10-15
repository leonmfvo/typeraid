export default function GameClear({ onRestart }: { onRestart:()=>void }) {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white font-mono p-4">
      <h1 className="text-5xl mb-4 text-green-400">達成！</h1>
      <p className="text-2xl mb-4">全ての敵を倒しました！</p>
      <button onClick={onRestart} className="px-6 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-400">再挑戦</button>
    </main>
  );
}