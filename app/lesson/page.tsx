import { PageTitle } from '@/components/lotus/ui'
import { QuizRunner } from '@/components/learn/quiz-runner'

export default function LessonPage() {
  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Today's Lesson / আজকের পাঠ" subtitle="5 new words for your level — no timer, just learning" emoji="📖" back="/" />
      <QuizRunner count={5} timed={false} title="Lesson" />
    </div>
  )
}
