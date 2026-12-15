import Image from 'next/image'
import { AlponaStrip } from '@/components/lotus/ui'

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="royal-card overflow-hidden p-0">
      <AlponaStrip className="mt-2" />
      <div className="relative aspect-[16/10] w-full">
        <Image
          src="/images/durga-maa.png"
          alt="Artistic illustration of Durga Maa's serene face with a soft golden halo and two pink lotus flowers"
          fill
          priority
          sizes="(max-width: 672px) 100vw, 672px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col items-center gap-1 px-4 pb-3 pt-2 text-center">
        <h1 id="hero-title" className="font-serif text-3xl leading-tight text-primary text-balance">
          LingoLotus
        </h1>
        <p className="font-serif text-lg text-foreground text-balance">learn with Sundori Neha! 🪷</p>
      </div>
      <AlponaStrip className="mb-2" />
    </section>
  )
}
