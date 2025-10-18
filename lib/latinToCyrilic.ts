// Converts latin letters into Macedonian Cyrillic for search
export function latinToCyrillic(text: string): string {
  const map: Record<string, string> = {
    a: "а",
    b: "б",
    v: "в",
    g: "г",
    d: "д",
    gj: "ѓ",
    e: "е",
    zh: "ж",
    z: "з",
    dz: "ѕ",
    i: "и",
    j: "ј",
    k: "к",
    l: "л",
    lj: "љ",
    m: "м",
    n: "н",
    nj: "њ",
    o: "о",
    p: "п",
    r: "р",
    s: "с",
    t: "т",
    kj: "ќ",
    u: "у",
    f: "ф",
    h: "х",
    c: "ц",
    ch: "ч",
    dzh: "џ",
    sh: "ш",
  };

  let result = text.toLowerCase();
  // handle multi-character combos first (dz, lj, nj, gj, kj, sh, ch, dzh)
  result = result
    .replace(/dzh/g, "џ")
    .replace(/gj/g, "ѓ")
    .replace(/kj/g, "ќ")
    .replace(/lj/g, "љ")
    .replace(/nj/g, "њ")
    .replace(/sh/g, "ш")
    .replace(/ch/g, "ч")
    .replace(/zh/g, "ж")
    .replace(/dz/g, "ѕ");

  // then replace remaining single characters
  result = result.replace(/[a-z]/g, (char) => map[char] || char);

  return result;
}
