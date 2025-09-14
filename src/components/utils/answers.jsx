// Lightweight Levenshtein distance for small strings
export function levenshtein(a, b) {
  a = String(a);
  b = String(b);
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  
  const dp = new Array(n + 1).fill(0);
  for (let j = 0; j <= n; j++) dp[j] = j;
  
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j - 1], dp[j]);
      prev = temp;
    }
  }
  return dp[n];
}

export function normalize(s) {
  return (s || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")     // drop punctuation/hyphens
    .replace(/\s+/g, " ")            // collapse spaces
    .trim()
    .replace(/\bs\b/g, "");          // singularize naive plural
}

export function isLenientMatch(user, key) {
  const u = normalize(user);
  const k = normalize(key);
  if (!u || !k) return u === k;
  if (u === k) return true;
  
  const d = levenshtein(u, k);
  const maxTolerance = Math.max(1, Math.floor(k.length * 0.15)); // ~15% tolerance
  return d <= maxTolerance;
}