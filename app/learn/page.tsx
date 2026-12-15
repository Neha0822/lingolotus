import { ModuleGrid } from '@/components/lotus/module-grid'
import { PageTitle } from '@/components/lotus/ui'

export default function LearnPage() {
  return (
    <div className="flex flex-col gap-5">
      <PageTitle title="Sob Path / All Modules" subtitle="Choose what to learn today with Neha" emoji="🪷" back="/" />
      <ModuleGrid />
    </div>
  )
}
