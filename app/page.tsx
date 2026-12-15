import { HomeHero } from '@/components/home/home-hero'
import { HomeDashboard } from '@/components/home/home-dashboard'

export default function HomePage() {
  return (
    <div className="flex flex-col gap-5">
      <HomeHero />
      <HomeDashboard />
    </div>
  )
}
