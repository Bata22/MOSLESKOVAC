// Službena lica na utakmici: sudije, zapisničar, delegat i linijske sudije.
// U bazi su to tekstualne kolone tabele matches (vidi supabase-izmene-2026-12.sql).

export const SLUZBENA_LICA = [
  { key: 'sudija1',    label: '1. sudija' },
  { key: 'sudija2',    label: '2. sudija' },
  { key: 'zapisnicar', label: 'Zapisničar' },
  { key: 'delegat',    label: 'Delegat' },
  { key: 'linijski1',  label: '1. linijski sudija' },
  { key: 'linijski2',  label: '2. linijski sudija' },
] as const

export type LiceKey = (typeof SLUZBENA_LICA)[number]['key']
export type Lica = Record<LiceKey, string>

export const LICE_KLJUCEVI: LiceKey[] = SLUZBENA_LICA.map(l => l.key)

export const PRAZNA_LICA: Lica = {
  sudija1: '', sudija2: '', zapisnicar: '', delegat: '', linijski1: '', linijski2: '',
}

type Izvor = Partial<Record<LiceKey, unknown>> | null | undefined

// Iz utakmice (baza) → uvek sva polja, kao tekst bez razmaka na krajevima
export function licaIzUtakmice(m: Izvor): Lica {
  const l = { ...PRAZNA_LICA }
  LICE_KLJUCEVI.forEach(k => {
    const v = m?.[k]
    l[k] = typeof v === 'string' ? v.trim() : ''
  })
  return l
}

// Za upis u bazu: prazno polje → null
export function licaZaBazu(l: Lica): Record<LiceKey, string | null> {
  const r = {} as Record<LiceKey, string | null>
  LICE_KLJUCEVI.forEach(k => { r[k] = l[k].trim() || null })
  return r
}

export const imaLica = (m: Izvor) => LICE_KLJUCEVI.some(k => licaIzUtakmice(m)[k] !== '')

// Upisana lica sa nazivom uloge, redom kao u SLUZBENA_LICA
export const popisLica = (m: Izvor) => {
  const l = licaIzUtakmice(m)
  return SLUZBENA_LICA.filter(x => l[x.key]).map(x => ({ key: x.key, label: x.label, ime: l[x.key] }))
}

// Jedan red teksta, npr. "Sudije: A, B · Zapisničar: C · Delegat: D · Linijske sudije: E, F"
export function formatLica(m: Izvor, sep = ' · ') {
  const l = licaIzUtakmice(m)
  const par = (a: string, b: string, oba: string, prvi: string, drugi: string) =>
    a && b ? `${oba}: ${a}, ${b}` : a ? `${prvi}: ${a}` : b ? `${drugi}: ${b}` : ''
  return [
    par(l.sudija1, l.sudija2, 'Sudije', '1. sudija', '2. sudija'),
    l.zapisnicar ? `Zapisničar: ${l.zapisnicar}` : '',
    l.delegat ? `Delegat: ${l.delegat}` : '',
    par(l.linijski1, l.linijski2, 'Linijske sudije', '1. linijski sudija', '2. linijski sudija'),
  ].filter(Boolean).join(sep)
}
