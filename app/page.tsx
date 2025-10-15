import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white text-center">
      <h1 className="text-5xl font-bold mb-6">🔥 TypeRaid 🔥</h1>
      <p className="text-xl mb-10">週替わりモンスターを協力して倒すタイピングゲーム</p>
      <Link
        href="/battle"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-lg font-semibold transition"
      >
        ゲームスタート
      </Link>
    </main>
  );
}

