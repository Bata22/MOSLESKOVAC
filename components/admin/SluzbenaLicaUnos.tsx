'use client'

import { useId } from 'react'
import { RotateCcw, Scale, X } from 'lucide-react'
import { SLUZBENA_LICA, imaLica, type Lica } from '@/lib/sluzbenaLica'

// Unos službenih lica (forme NOVA UTAKMICA i UREDI UTAKMICU).
// Dok se kuca, nude se imena iz taba SUDIJE, a može da se upiše i ime kog nema na spisku.

type Props = {
  value: Lica
  onChange: (l: Lica) => void
  predlozi: string[]        // imena iz tabele sudije
  prethodna?: Lica | null   // lica sa poslednje sačuvane utakmice
}

export default function SluzbenaLicaUnos({ value, onChange, predlozi, prethodna }: Props) {
  const listId = 'sudije-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const popunjeno = imaLica(value)

  return (
    <div className="rounded-xl border border-white/10 bg-[#002d63]/30 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <p className="flex items-center gap-1.5 text-xs text-[#f5c518] font-semibold tracking-wider uppercase">
          <Scale className="w-3.5 h-3.5" /> Službena lica
        </p>
        <div className="flex items-center gap-3">
          {prethodna && imaLica(prethodna) && !popunjeno && (
            <button type="button" onClick={() => onChange({ ...prethodna })}
              className="inline-flex items-center gap-1 text-[11px] text-blue-300 hover:text-[#f5c518] underline underline-offset-2">
              <RotateCcw className="w-3 h-3" /> Ista kao na prethodnoj utakmici
            </button>
          )}
          {popunjeno && (
            <button type="button" onClick={() => onChange(Object.fromEntries(SLUZBENA_LICA.map(l => [l.key, ''])) as Lica)}
              className="inline-flex items-center gap-1 text-[11px] text-blue-400 hover:text-red-300 underline underline-offset-2">
              <X className="w-3 h-3" /> Obriši sve
            </button>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {SLUZBENA_LICA.map(l => (
          <div key={l.key}>
            <label className="label">{l.label}</label>
            <input type="text" className="field-input" list={listId} autoComplete="off" placeholder="Ime i prezime"
              value={value[l.key]} onChange={e => onChange({ ...value, [l.key]: e.target.value })} />
          </div>
        ))}
      </div>
      <datalist id={listId}>
        {predlozi.map(n => <option key={n} value={n} />)}
      </datalist>

      <p className="mt-3 text-[11px] text-blue-500">
        Dok kucaš, nude se imena iz taba SUDIJE — može i ime kog nema na spisku. Prazna polja se ne prikazuju na sajtu.
      </p>
    </div>
  )
}
