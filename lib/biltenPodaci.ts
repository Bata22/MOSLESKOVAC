// Koje utakmice ulaze u bilten (čista logika, bez React-a — koristi je generator biltena).
//
// - Rezultati: završene utakmice iz izabranog kola i/ili perioda.
// - Raspored:  zakazane utakmice iz posebnog kola/perioda (predlog: sledeće kolo ili narednih 7 dana).
// - Odložene:  sve odložene utakmice u sezoni — stoje u biltenu dok ne dobiju novi termin ili se ne odigraju.

export type BiltenFilter = {
  kolo: string
  dateFrom: string
  dateTo: string
  rKolo: string
  rFrom: string
  rTo: string
  saRasporedom: boolean
  saOdlozenim: boolean
}

type M = {
  status?: string | null
  round?: string | number | null
  match_date?: string | null
  match_time?: string | null
}

const pad = (n: number) => String(n).padStart(2, '0')
export const isoDan = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function dodajDane(iso: string, n: number) {
  const d = new Date(`${iso}T00:00:00`)
  d.setDate(d.getDate() + n)
  return isoDan(d)
}

// Predlog za raspored: posle N. kola → (N+1). kolo; posle perioda → narednih 7 dana;
// bez filtera rezultata → 7 dana od danas.
export function predlogRasporeda(kolo: string, dateTo: string, danas: string) {
  const k = kolo.trim()
  const n = parseInt(k, 10)
  if (k && Number.isFinite(n)) return { rKolo: String(n + 1), rFrom: '', rTo: '' }
  const od = dateTo ? dodajDane(dateTo, 1) : danas
  return { rKolo: '', rFrom: od, rTo: dodajDane(od, 6) }
}

export function uOkviru(m: M, kolo: string, od: string, doDana: string) {
  const datum = String(m.match_date ?? '')
  return (!kolo.trim() || String(m.round ?? '').trim() === kolo.trim())
    && (!od || datum >= od)
    && (!doDana || datum <= doDana)
}

export const poKoluIDatumu = (a: M, b: M) =>
  (Number(a.round) || 0) - (Number(b.round) || 0) ||
  String(a.match_date ?? '').localeCompare(String(b.match_date ?? '')) ||
  String(a.match_time ?? '').localeCompare(String(b.match_time ?? ''))

export const poDatumu = (a: M, b: M) =>
  String(a.match_date ?? '').localeCompare(String(b.match_date ?? '')) ||
  String(a.match_time ?? '').localeCompare(String(b.match_time ?? '')) ||
  (Number(a.round) || 0) - (Number(b.round) || 0)

export function razvrstajUtakmice<T extends M>(ms: T[], f: BiltenFilter) {
  const rezultati = ms
    .filter(m => m.status === 'finished' && uOkviru(m, f.kolo, f.dateFrom, f.dateTo))
    .sort(poKoluIDatumu)
  const raspored = f.saRasporedom
    ? ms.filter(m => (m.status === 'scheduled' || m.status === 'live') && uOkviru(m, f.rKolo, f.rFrom, f.rTo)).sort(poDatumu)
    : []
  const odlozene = f.saOdlozenim
    ? ms.filter(m => m.status === 'postponed').sort(poDatumu)
    : []
  return { rezultati, raspored, odlozene }
}
