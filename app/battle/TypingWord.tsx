// TypingWord.tsx

type TypingWordProps = { 
  display: string; 
  kana: string; 
  currentRoma: string; 
  activeRomaOptions: string[]; 
};

export default function TypingWord({ 
  display, 
  kana, 
  currentRoma, 
  activeRomaOptions 
}: TypingWordProps) {
  
  if (!kana) return null; 

  let mainHintRoma = activeRomaOptions[0] || ''; 
  
  // ★不具合最終修正ロジック★
  // currentRoma に「x」または「l」が含まれており、それが有効なオプションの先頭である場合、
  // その特殊な打ち方の候補を最優先でメインヒントとして採用する。
  const usesSpecialInput = currentRoma.includes('x') || currentRoma.includes('l');
  
  if (usesSpecialInput) {
      // currentRomaで始まっていて、かつ「x」または「l」を含む候補を「ベスト候補」とする
      const bestCandidate = activeRomaOptions.find(option => 
          option.includes('x') || option.includes('l')
      );
      
      if (bestCandidate) {
          mainHintRoma = bestCandidate;
      }
  } else {
      // 通常の入力（shi vs siなど）の場合は、残りの部分が最も短い候補を選ぶ（論理的に最も正しい）
      let minRemainingLength = Infinity;
      
      for (const option of activeRomaOptions) {
          const remainingLength = option.length - currentRoma.length;
          
          if (remainingLength < minRemainingLength) {
              minRemainingLength = remainingLength;
              mainHintRoma = option; // 最短候補をメインヒントに設定
          }
      }
  }
  
  const remainingRomaHint = mainHintRoma.substring(currentRoma.length);
  // メインヒントとして採用したものを 'otherOptions' から除外
  const otherOptions = activeRomaOptions.filter(opt => opt !== mainHintRoma);

  return (
    <div className="text-center mb-6">
      <p className="text-xl text-gray-300">原文: {display}</p>
      
      {/* -------------------- かな表示 -------------------- */}
      <p className="text-lg mt-2">
        <span className="text-yellow-400 font-bold">{kana.charAt(0)}</span>
        <span className="text-gray-400">{kana.slice(1)}</span>
      </p>

      {/* -------------------- ローマ字ヒント -------------------- */}
      <p className="text-2xl tracking-widest mt-2 relative">
        <span className="text-green-400 font-mono">{currentRoma}</span>
        <span className="text-gray-500 font-mono">{remainingRomaHint}</span>
      </p>

      {/* -------------------- 複数打ちの別解ヒント (si/shi) -------------------- */}
      {otherOptions.length > 0 && (
        <div className="text-sm text-gray-600 mt-1 font-mono">
          {otherOptions.map((opt, index) => (
            <span key={index} className="ml-2">
              / {opt.substring(currentRoma.length)} 
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
