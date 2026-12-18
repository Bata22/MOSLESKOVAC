import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import MatchCard from '@/components/MatchCard'

// Jedna grupa utakmica na stranici kategorije (zakazane, rezultati, odložene...).
// Prvih `limit` kartica vidi se odmah, ostale iza dugmeta „Prikaži još“ (radi i bez JavaScript-a).

type Props = {
  id: string
  naslov: string
  ikona: ReactNode
  boja: string
  utakmice: any[]
  limit?: number
}

export default function UtakmiceSekcija({ id, naslov, ikona, boja, utakmice, limit = 6 }: Props) {
  if (!utakmice.length) return null
  const prve = utakmice.slice(0, limit)
  const ostale = utakmice.slice(limit)
  const grid = 'grid md:grid-cols-2 lg:grid-cols-3 gap-4'

  return (
    <section id={id} className="mt-12 scroll-mt-24">
      <div className="flex items-center gap-3 mb-5" style={{ color: boja }}>
        {ikona}
        <h2 className="font-display text-2xl tracking-widest">{naslov}</h2>
        <span className="text-xs text-blue-400 bg-[#003f8a]/30 px-2 py-0.5 rounded">{utakmice.length}</span>
      </div>

      <div className={grid}>
        {prve.map(m => <MatchCard key={m.id} match={m} />)}
      </div>

      {ostale.length > 0 && (
        <details className="group">
          <summary className="list-none [&::-webkit-details-marker]:hidden group-open:hidden mt-5 mx-auto w-fit cursor-pointer select-none
            flex items-center gap-1.5 px-5 py-2 rounded-lg glass text-sm font-semibold text-blue-200 hover:text-white hover:border-[#f5c518]/50 transition-colors">
            Prikaži još {ostale.length} <ChevronDown className="w-4 h-4" />
          </summary>
          <div className={`${grid} mt-4`}>
            {ostale.map(m => <MatchCard key={m.id} match={m} />)}
          </div>
        </details>
      )}
    </section>
  )
}
