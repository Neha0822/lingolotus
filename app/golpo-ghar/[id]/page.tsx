import { notFound } from 'next/navigation'
import { NOVELS } from '@/lib/data/novels'
import { NovelReader } from '@/components/golpo/novel-reader'

export function generateStaticParams() {
  return NOVELS.map((n) => ({ id: n.id }))
}

export default async function NovelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const novel = NOVELS.find((n) => n.id === id)
  if (!novel) notFound()
  return <NovelReader novel={novel} />
}
