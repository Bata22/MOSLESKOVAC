export type Category =
  // Muška vertikala
  | 'seniori' | 'juniori' | 'kadeti' | 'pioniri' | 'predpioniri' | 'mini-muski' | 'razvojna mini muski'
  // Ženska vertikala
  | 'seniorke' | 'juniorke' | 'kadetkinje' | 'pionirke' | 'predpionirke' | 'mini-zenske' | 'razvojna mini' | 'pionirke-liga-jug' | 'pionirke-liga-sever'

export type MatchStatus = 'scheduled' | 'live' | 'finished' | 'postponed'

// Jedan odigran set: poeni domaćina i gosta (npr. 25:20)
export interface SetScore {
  home: number
  away: number
}

export interface Team {
  id: string
  name: string
  category: Category
  city: string
  created_at: string
}

export interface Standing {
  id: string
  team_id: string
  team?: Team
  category: Category
  season: string
  position: number
  played: number
  won: number
  lost: number
  sets_won: number
  sets_lost: number
  points_won: number
  points_lost: number
  points: number
}

export interface Match {
  id: string
  home_team_id: string
  away_team_id: string
  home_team?: Team
  away_team?: Team
  category: Category
  season: string
  match_date: string
  match_time?: string
  venue?: string
  home_score?: number
  away_score?: number
  home_sets?: number
  away_sets?: number
  set_scores?: SetScore[] | null   // rezultat po setovima (kolona JSONB)
  // službena lica (lib/sluzbenaLica.ts)
  sudija1?: string | null
  sudija2?: string | null
  zapisnicar?: string | null
  delegat?: string | null
  linijski1?: string | null
  linijski2?: string | null
  status: MatchStatus
  round?: string
  redni_broj?: string
  notes?: string
}

export const CATEGORIES_MUSKI: { value: Category; label: string }[] = [
  { value: 'seniori',     label: 'Seniori'      },
  { value: 'juniori',     label: 'Juniori'      },
  { value: 'kadeti',      label: 'Kadeti'       },
  { value: 'pioniri',     label: 'Pioniri'      },
  { value: 'predpioniri', label: 'Predpioniri'  },
  { value: 'mini-muski',  label: 'Mini (muški)' },
  { value: 'razvojna mini muski', label: 'Razvojna Mini (muški)' },
]

export const CATEGORIES_ZENSKE: { value: Category; label: string }[] = [
  { value: 'seniorke',     label: 'Seniorke'       },
  { value: 'juniorke',     label: 'Juniorke'       },
  { value: 'kadetkinje',   label: 'Kadetkinje'     },
  { value: 'pionirke-liga-jug', label: 'Pionirke - Liga Jug' },
  { value: 'pionirke-liga-sever', label: 'Pionirke - Liga Sever' },
  // { value: 'pionirke',     label: 'Pionirke'       },
  { value: 'predpionirke', label: 'Predpionirke'   },
  { value: 'mini-zenske',  label: 'Mini (ženski)'  },
  { value: 'razvojna mini',  label: 'Razvojna Mini  (ženski)'  },
  
]

// Sve kategorije zajedno (za admin forme, itd.)
export const CATEGORIES = [...CATEGORIES_MUSKI, ...CATEGORIES_ZENSKE]

// Helper: da li je kategorija ženska
export function isZenska(cat: Category): boolean {
  return CATEGORIES_ZENSKE.some(c => c.value === cat)
}

export const SEASONS = ['2026/2027','2025/2026','2027/2028','2028/2029','2029/2030']
