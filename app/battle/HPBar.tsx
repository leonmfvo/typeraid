export default function HPBar({ hp }: { hp: number }) {
  return (
    // ★修正箇所: w-full max-w-md を w-[448px] に変更し、mx-auto を追加★
    <div className="w-[448px] h-6 bg-gray-700 rounded overflow-hidden mx-auto">
      <div 
        className="h-full bg-red-500 transition-all duration-300" 
        style={{ width: `${(hp / 1000) * 100}%` }}
      >
      </div>
    </div>
  );
}