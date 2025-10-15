export const kanaToRomaMap: Record<string, string[]> = {
  // ひらがな
  あ:["a"], い:["i"], う:["u"], え:["e"], お:["o"],
  か:["ka"], き:["ki"], く:["ku"], け:["ke"], こ:["ko"],
  さ:["sa"], し:["shi","si"], す:["su"], せ:["se"], そ:["so"],
  た:["ta"], ち:["chi","ti"], つ:["tsu","tu"], て:["te"], と:["to"],
  な:["na"], に:["ni"], ぬ:["nu"], ね:["ne"], の:["no"],
  は:["ha"], ひ:["hi"], ふ:["fu","hu"], へ:["he"], ほ:["ho"],
  ま:["ma"], み:["mi"], む:["mu"], め:["me"], も:["mo"],
  や:["ya"], ゆ:["yu"], よ:["yo"],
  ら:["ra"], り:["ri"], る:["ru"], れ:["re"], ろ:["ro"],
  わ:["wa"], を:["wo"], ん:["nn","n"],
  // 濁音・半濁音
  が:["ga"], ぎ:["gi"], ぐ:["gu"], げ:["ge"], ご:["go"],
  ざ:["za"], じ:["ji","zi"], ず:["zu"], ぜ:["ze"], ぞ:["zo"],
  だ:["da"], ぢ:["ji","di"], づ:["zu","du"], で:["de"], ど:["do"],
  ば:["ba"], び:["bi"], ぶ:["bu"], べ:["be"], ぼ:["bo"],
  ぱ:["pa"], ぴ:["pi"], ぷ:["pu"], ぺ:["pe"], ぽ:["po"],
  // 拗音
  きゃ:["kya"], きゅ:["kyu"], きょ:["kyo"],
  しゃ:["sha","sya"], しゅ:["shu","syu"], しょ:["sho","syo"],
  ちゃ:["cha","tya"], ちゅ:["chu","tyu"], ちょ:["cho","tyo"],
  にゃ:["nya"], にゅ:["nyu"], にょ:["nyo"],
  ひゃ:["hya"], ひゅ:["hyu"], ひょ:["hyo"],
  みゃ:["mya"], みゅ:["myu"], みょ:["myo"],
  りゃ:["rya"], りゅ:["ryu"], りょ:["ryo"],
  ぎゃ:["gya"], ぎゅ:["gyu"], ぎょ:["gyo"],
  じゃ:["ja","zya"], じゅ:["ju","zyu"], じょ:["jo","zyo"],
  びゃ:["bya"], びゅ:["byu"], びょ:["byo"],
  ぴゃ:["pya"], ぴゅ:["pyu"], ぴょ:["pyo"],
  // 拗音追加
  しぇ:["she","sye"], じぇ:["je","zye"], ちぇ:["che","tye"],
  ふぁ:["fa","hwa"], ふぃ:["fi","hwi"], ふぇ:["fe","hwe"], ふぉ:["fo","hwo"],
  てぃ:["ti","tei"], でぃ:["di","dexi"], うぃ:["wi"], うぇ:["we"], うぉ:["wo"],
  ー:["-"],
  
  // 句読点の追加
  "。":[".", " "], // ピリオドとスペースで入力
  "、":[","],       // カンマで入力
  
  // 半角英数字
  "0":["0"], "1":["1"], "2":["2"], "3":["3"], "4":["4"],
  "5":["5"], "6":["6"], "7":["7"], "8":["8"], "9":["9"],
  a:["a"], b:["b"], c:["c"], d:["d"], e:["e"], f:["f"], g:["g"],
  h:["h"], i:["i"], j:["j"], k:["k"], l:["l"], m:["m"], n:["n"],
  o:["o"], p:["p"], q:["q"], r:["r"], s:["s"], t:["t"], u:["u"],
  v:["v"], w:["w"], x:["x"], y:["y"], z:["z"],
  A:["A"], B:["B"], C:["C"], D:["D"], E:["E"], F:["F"], G:["G"],
  H:["H"], I:["I"], J:["J"], K:["K"], L:["L"], M:["M"], N:["N"],
  O:["O"], P:["P"], Q:["Q"], R:["R"], S:["S"], T:["T"], U:["U"],
  V:["V"], W:["W"], X:["X"], Y:["Y"], Z:["Z"],
};

/**
 * kana → ローマ字候補配列に変換
 * 促音「っ」の処理を組み込み、次の文字の子音を重ねるルールと、
 * 'x', 'l', 't' での入力ルールに対応します。
 */
export function kanaToRomaOptions(kana: string): string[][] {
  const result: string[][] = [];
  let i = 0;
  while(i < kana.length){
    let match: string[] | undefined;

    // --- 促音「っ」の特殊処理 ---
    if (kana[i] === "っ") {
      let nextKanaKey = "";
      
      // 次の文字が有効なキーとなるか、最大3文字先まで探す
      for(let l=3; l>=1; l--){
        const key = kana.slice(i+1, i+1+l);
        if(kanaToRomaMap[key]){
          nextKanaKey = key;
          break;
        }
      }

      const specialOptions = ['xtu', 'ltu', 't']; // 例外的な入力 (xtsu, ltsu, ttsu など)

      if (nextKanaKey) {
        // 次の文字のローマ字候補を取得
        const nextRomaOptions = kanaToRomaMap[nextKanaKey];
        const doubledConsonants: string[] = [];

        for (const roma of nextRomaOptions) {
          // 一般的な促音ルール: 次のローマ字の最初の子音を重ねる
          const firstLetter = roma.charAt(0);
          
          if (roma.startsWith('ch')) {
            // 'cha', 'chi', 'chu', 'cho' の場合、'c'と't'の両方を許容
            doubledConsonants.push('c', 't');
          } else if (roma.startsWith('sh') || roma.startsWith('s')) {
            // 'sha', 'shi', 'shu', 'sho' の場合、's'を許容
            doubledConsonants.push('s');
          } else if (roma.startsWith('ts')) {
             // 'tsu' の場合、't'を許容
             doubledConsonants.push('t');
          } else {
             // 上記以外の子音（k, g, d, h, b, p, m, r, y, wなど）
             // ただし、母音('a', 'i', 'u', 'e', 'o')、'y', 'w', 'n', '-' は除外
             if (firstLetter && !['a', 'i', 'u', 'e', 'o', 'y', 'w', 'n', '-'].includes(firstLetter)) {
                doubledConsonants.push(firstLetter);
             }
          }
        }
        
        // 重複を排除し、例外オプションと結合して「っ」の候補とする
        match = Array.from(new Set([...doubledConsonants, ...specialOptions]));
        result.push(match);
        i++; // 「っ」だけ消費
        continue;
      }
      
      // 次の文字が見つからない場合（例: 最後の文字が「っ」）、例外オプションのみを候補とする
      result.push(specialOptions);
      i++;
      continue;
    }

    // --- 通常の文字処理 ---
    let sliceLen = 0;
    match = undefined;
    for(let l=3; l>=1; l--){
      const key = kana.slice(i,i+l);
      if(kanaToRomaMap[key]){
        sliceLen = l;
        match = kanaToRomaMap[key];
        break;
      }
    }
    
    if(match){
      result.push(match);
      i += sliceLen;
    } else {
      // マップにない文字（例: 記号）はそのまま候補とする
      result.push([kana[i]]);
      i++;
    }
  }
  return result;
}