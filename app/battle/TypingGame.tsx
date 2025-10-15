// TypingGame.tsx
"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { words } from "./words";
import { kanaToRomaOptions } from "./KanaToRomaMap";
import HPBar from "./HPBar";
import TypingWord from "./TypingWord";
import GameClear from "./GameClear";

// 配列を展開して全候補文字列を作る関数
const expandOptions = (options: string[][]): string[] => {
  let result = [""];
  for (const opt of options) {
    const newResult: string[] = [];
    for (const prefix of result) {
      for (const o of opt) newResult.push(prefix + o);
    }
    result = newResult;
  }
  return result;
};

// kanaToRomaOptionsは string[][] を返すため、それを string[] に変換するヘルパー関数
const getKanaToRomaOptions = (kana: string): string[] => {
    // kanaToRomaOptionsが返すのは、分割されたローマ字候補の配列（例: [['shi', 'si'], ['n']]）
    const optionsArray = kanaToRomaOptions(kana);
    // 全候補文字列の配列に展開（例: ['shin', 'sin']）
    const flattenedOptions = expandOptions(optionsArray);
    
    // 重複を取り除いて返す
    return Array.from(new Set(flattenedOptions)); 
};


export default function TypingGame() {
  const [wordIndex, setWordIndex] = useState(0);
  const [currentRoma, setCurrentRoma] = useState(""); // 現在入力中のローマ字 (例: 's', 'sh')
  const [hp, setHp] = useState(1000);
  const [gameOver, setGameOver] = useState(false);
  const [shake, setShake] = useState(false);
  
  const damage = 10;
  
  const word = words[wordIndex];
  // wordが存在しない場合（ゲームクリア後など）に備えてガード
  const targetKana = word?.kana || "";
  
  // 現在のひらがな/記号に対する全てのローマ字候補（例: ['shin', 'sin', ...]）
  // targetKanaが変わったときだけ再計算
  const allRomaCandidates = useMemo(() => getKanaToRomaOptions(targetKana), [targetKana]);
  
  // プレイヤーが入力中のローマ字で絞り込まれた候補のリスト
  const [activeRomaOptions, setActiveRomaOptions] = useState<string[]>(allRomaCandidates);

  // wordIndexが変わったとき、またはゲーム開始時にStateをリセット
  useEffect(() => {
    setActiveRomaOptions(allRomaCandidates);
    setCurrentRoma("");
  }, [allRomaCandidates]);


  const handleKey = useCallback((e: KeyboardEvent) => {
      if (gameOver) return;

      let key = e.key;
      
      // 全角→半角変換
      if (key.length === 1) {
        const code = key.charCodeAt(0);
        if (code >= 65281 && code <= 65374) key = String.fromCharCode(code - 65248);
      }

      // 英数字、ピリオド(.)、スペース(\s)、カンマ(,)を許可
      if (!/^[a-z0-9\.\s,]$/i.test(key)) return;

      const newKey = key.toLowerCase();
      const newRoma = currentRoma + newKey;

      // 1. 候補の絞り込み
      const filteredOptions = activeRomaOptions.filter(roma => 
          roma.startsWith(newRoma)
      );

      if (filteredOptions.length > 0) {
          // --- (A) 部分一致 または 完全一致 (入力続行) ---
          
          setCurrentRoma(newRoma);
          setActiveRomaOptions(filteredOptions);
          
          // ★不具合修正箇所: setHp内でHPが0になったか判定し、即座にgameOverを設定する
          setHp(prev => {
              const newHp = Math.max(prev - damage, 0);
              
              // HPが0になったら、メーターとゲームオーバーを同時に設定
              if (newHp === 0) {
                  setGameOver(true);
              }
              return newHp;
          });
          
          setShake(true);
          setTimeout(() => setShake(false), 100);

          // 2. 単語入力完了判定
          const completed = filteredOptions.some(c => c === newRoma);

          if (completed) {
              // --- (B) 単語入力完了 (次の単語へ) ---
              
              if (wordIndex < words.length - 1) {
                  setWordIndex(prev => prev + 1);
                  // 次の単語に進むため、StateはuseEffectでリセットされます
              } else {
                  // 全単語完了によるゲームオーバー
                  setGameOver(true);
              }
          }
      } 
  }, [currentRoma, activeRomaOptions, gameOver, wordIndex]);

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  // wordが存在しない（ゲームクリア）または gameOverがtrueの場合
  if (gameOver || !word) 
    return (
      <GameClear
        onRestart={() => {
          setGameOver(false);
          setWordIndex(0);
          setCurrentRoma("");
          setHp(1000);
        }}
      />
    );


  return (
    <div>
      <HPBar hp={hp} />
      <TypingWord
        display={word.display}
        kana={word.kana}
        currentRoma={currentRoma}
        activeRomaOptions={activeRomaOptions}
      />
    </div>
  );
}