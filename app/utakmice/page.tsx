import { redirect } from 'next/navigation'

// Stranica „Utakmice“ je spojena sa stranicom kategorije (/timovi): tamo su tabela i sve utakmice.
// Stari linkovi (/utakmice?kategorija=…&sezona=…) vode na istu kategoriju i sezonu.

interface Props {
  searchParams: { kategorija?: string; sezona?: string }
}

export default function UtakmicePage({ searchParams }: Props) {
  const p = new URLSearchParams()
  if (searchParams.kategorija) p.set('kategorija', searchParams.kategorija)
  if (searchParams.sezona) p.set('sezona', searchParams.sezona)
  const q = p.toString()
  redirect(q ? `/timovi?${q}` : '/timovi')
}
