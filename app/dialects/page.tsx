import { DIALECTS } from '@/lib/data/lessons'
import { NehaSays, PageTitle, RoyalCard } from '@/components/lotus/ui'

export default function DialectsPage() {
  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Dialects / উপভাষা" subtitle="Same meaning, different Bangla!" emoji="🗺️" />
      <NehaSays size="sm">Bangla ek, kintu jaygay jaygay bolar dhong alada. Dekho to! 🌸</NehaSays>
      <RoyalCard className="overflow-x-auto p-0">
        <table className="w-full min-w-[520px] text-left text-sm">
          <caption className="sr-only">Comparison of Kolkata, Malda and Bangladesh Bangla</caption>
          <thead className="bg-primary text-primary-foreground">
            <tr>
              <th scope="col" className="p-3">Meaning</th>
              <th scope="col" className="p-3">🏙️ Kolkata</th>
              <th scope="col" className="p-3">🥭 Malda</th>
              <th scope="col" className="p-3">🇧🇩 Bangladesh</th>
            </tr>
          </thead>
          <tbody>
            {DIALECTS.map((d, i) => (
              <tr key={d.meaning} className={i % 2 ? 'bg-secondary/50' : 'bg-card'}>
                <th scope="row" className="p-3 font-semibold">{d.meaning}</th>
                <td className="p-3">{d.kolkata}</td>
                <td className="p-3">{d.malda}</td>
                <td className="p-3">{d.bangladesh}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </RoyalCard>
    </div>
  )
}
