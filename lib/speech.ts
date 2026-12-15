export type LangCode = 'bn' | 'en' | 'hi' | 'ko' | 'ja' | 'es' | 'fr' | 'zh'

export const LANGS: { code: LangCode; name: string; native: string; flag: string; bcp: string }[] = [
  { code: 'bn', name: 'Bengali', native: 'বাংলা', flag: '🇮🇳', bcp: 'bn-IN' },
  { code: 'en', name: 'English', native: 'English', flag: '🇬🇧', bcp: 'en-US' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳', bcp: 'hi-IN' },
  { code: 'ko', name: 'Korean', native: '한국어', flag: '🇰🇷', bcp: 'ko-KR' },
  { code: 'ja', name: 'Japanese', native: '日本語', flag: '🇯🇵', bcp: 'ja-JP' },
  { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸', bcp: 'es-ES' },
  { code: 'fr', name: 'French', native: 'Français', flag: '🇫🇷', bcp: 'fr-FR' },
  { code: 'zh', name: 'Chinese', native: '中文', flag: '🇨🇳', bcp: 'zh-CN' },
]

export function bcpFor(code: LangCode) {
  return LANGS.find((l) => l.code === code)?.bcp ?? 'en-US'
}

export function speak(text: string, lang: LangCode | string = 'bn', onEnd?: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false
  const bcp = lang.includes('-') ? lang : bcpFor(lang as LangCode)
  window.speechSynthesis.cancel()
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = bcp
  utter.rate = 0.85
  utter.pitch = 1.1
  const voices = window.speechSynthesis.getVoices()
  const prefix = bcp.split('-')[0]
  const voice =
    voices.find((v) => v.lang === bcp) ?? voices.find((v) => v.lang.toLowerCase().startsWith(prefix))
  if (voice) utter.voice = voice
  if (onEnd) utter.onend = onEnd
  window.speechSynthesis.speak(utter)
  return true
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel()
}

type RecognitionCtor = new () => {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: (e: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void
  onerror: (e: { error: string }) => void
  onend: () => void
  start: () => void
  stop: () => void
}

export function getRecognition(): RecognitionCtor | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[.,!?।'"“”‘’\-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function similarity(a: string, b: string) {
  const x = normalize(a)
  const y = normalize(b)
  if (!x || !y) return 0
  if (x === y) return 1
  const dp: number[][] = Array.from({ length: x.length + 1 }, (_, i) => [i, ...Array(y.length).fill(0)])
  for (let j = 1; j <= y.length; j++) dp[0][j] = j
  for (let i = 1; i <= x.length; i++)
    for (let j = 1; j <= y.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1))
  return 1 - dp[x.length][y.length] / Math.max(x.length, y.length)
}
