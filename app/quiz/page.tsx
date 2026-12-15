import { PageTitle } from '@/components/lotus/ui'
import { QuizRunner } from '@/components/learn/quiz-runner'

export default function QuizPage() {
  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="10 Question Quiz" subtitle="15 seconds per question · wrong answer = -1 heart" emoji="🏆" />
      <QuizRunner count={10} timed title="Quiz" />
    </div>
  )
}
