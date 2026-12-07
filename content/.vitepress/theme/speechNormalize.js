// Normalises page text for natural Text-to-Speech (TTS) pronunciation.
// Browser speech synthesis engines treat ALL-CAPS tokens as initialisms and
// spell them out letter-by-letter ("B-U-M-P-O-N-O-M-I-C-S", "G-I-V-E").
// This helper preserves genuine acronyms (AI, HI, GDP, LLM, LLN, BYOK, etc.)
// while converting pronounceable ALL-CAPS terms and symbols into natural speech.

const KEEP_AS_ACRONYM = new Set([
  'BYOK',
  'OECD',
  'UNDP',
  'PDCA',
  'PDSA',
  'ISEW',
  'GDPR',
  'CEFR',
  'LLMS',
  'LLNS',
  'HTML',
  'HTTP',
  'HTTPS',
  'JSON',
  'YAML'
])

const ROMAN_PARTS = {
  I: '1',
  II: '2',
  III: '3',
  IV: '4',
  V: '5',
  VI: '6'
}

const EXPLICIT_REPLACEMENTS = [
  [/[®™©]/g, ''],
  [/\bPart\s+(VI|IV|V|III|II|I)\b/g, (_, r) => `Part ${ROMAN_PARTS[r] || r}`],
  [/\bBUMPONOMICS\b/g, 'Bumponomics'],
  [/\bBUMPSKILLS\b/g, 'Bumpskills'],
  [/\bBUMPSCAPES\b/g, 'Bumpscapes'],
  [/\bBUMPSTRATA\b/g, 'Bumpstrata'],
  [/\bBUMPS\b/g, 'Bumps'],
  [/\bSPARRING\b/g, 'Sparring'],
  [/\bGIVE\b/g, 'Give'],
  [/\bTRADE-OFFS\b/g, 'trade-offs'],
  [/\bTRADE-OFF\b/g, 'trade-off'],
  [/\bWHO['’]S\b/g, "Who's"],
  [/\bWHO\b/g, 'Who'],
  [/\bARSED\b/g, 'arsed'],
  [/\bPOP\b/g, 'Pop'],
  [/\bACT\b/g, 'Act'],
  [/\b4Ds\b/g, 'Four Ds'],
  [/\b4D\b/g, 'Four D'],
  [/\bB\.V\./g, 'B V'],
  [/\b(?:https?:\/\/)?(?:www\.)?bumps\.app\b/gi, 'bumps dot app'],
  [/\b(?:https?:\/\/)?(?:www\.)?bumponomics\.com\b/gi, 'bumponomics dot com'],
  [/\b(?:https?:\/\/)?(?:www\.)?bumpconductor\.com\b/gi, 'bumpconductor dot com']
]

export function normalizeForSpeech(text) {
  if (!text) return ''
  let out = String(text)

  for (const [pattern, replacement] of EXPLICIT_REPLACEMENTS) {
    out = out.replace(pattern, replacement)
  }

  // Convert any remaining ALL-CAPS words of 4+ letters (not in the acronym allowlist)
  // to Title Case so TTS pronounces them as words instead of spelling them out.
  out = out.replace(/\b([A-Z]{4,})\b/g, (word) => {
    if (KEEP_AS_ACRONYM.has(word)) return word
    return word.charAt(0) + word.slice(1).toLowerCase()
  })

  return out.replace(/\s+/g, ' ').trim()
}
