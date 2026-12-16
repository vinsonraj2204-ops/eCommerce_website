import { useState } from 'react'
import { shell, dark, outline, textLink, eyebrow, title, Icon, Crumbs } from '../components/primitives'
import { ProductCard } from '../components/ProductCard'
import { products, sizes } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
import type { CardActions, Product } from '../types'

const quizSteps = [
  { question: 'What size mattress do you need?', options: sizes },
  { question: 'What is your preferred sleeping position?', options: ['Side', 'Back', 'Stomach', 'Combination'] },
  { question: 'What firmness do you prefer?', options: ['Plush', 'Medium Firm', 'Firm', 'Not sure'] },
  { question: 'Do you experience pressure or discomfort while sleeping?', options: ['Shoulders or hips', 'Lower back', 'General discomfort', 'No discomfort'] },
  { question: 'What is your budget?', options: ['Under ₹8,000', '₹8,000–₹12,000', 'Over ₹12,000', 'Flexible'] },
] as const

function score(p: Product, answers: string[]): number {
  const price = p.price + Math.max(0, sizes.indexOf(answers[0])) * 1500
  return (
    (p.sleep === answers[1] ? 3 : 0) +
    (p.firmness === answers[2] ? 3 : 0) +
    (answers[3] === 'Shoulders or hips' && p.type === 'Memory Foam' ||
      answers[3] === 'Lower back' && p.type === 'Orthopedic' ||
      answers[3] === 'General discomfort' && p.type === 'Latex' ? 2 : 0) +
    (answers[4] === 'Under ₹8,000' && price < 8000 ||
      answers[4] === '₹8,000–₹12,000' && price >= 8000 && price <= 12000 ||
      answers[4] === 'Over ₹12,000' && price > 12000 ? 7 : 0)
  )
}

export function Quiz({ actions }: { actions: CardActions }) {
  usePageTitle('Mattress Finder')
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const done = step === quizSteps.length

  const mattresses = products.filter(p => p.category === 'Mattresses')
  const picks = done ? [...mattresses].sort((a, b) => score(b, answers) - score(a, answers)).slice(0, 3) : []

  return (
    <main className={`${shell} pb-14`}>
      <Crumbs current="Mattress finder" />

      {/* Header */}
      <div className="rounded-2xl bg-sand p-6 sm:p-10">
        <p className={eyebrow}>The Restwell mattress finder</p>
        <h1 className={`${title} mt-2`}>{done ? 'Your sleep matches' : 'Find your best sleep'}</h1>
        <p className="mt-2 text-muted">
          {done
            ? `Personalised recommendations for a ${(answers[0] || '').toLowerCase()} mattress, based on your sleep position, comfort preferences and budget.`
            : "Tell us a little about how you sleep. We'll help you find a mattress that fits."}
        </p>
      </div>

      {done
        ? (
          <div className="mt-6">
            {/* Score breakdown */}
            <div className="mb-6 grid grid-cols-2 gap-3 rounded-xl border border-line bg-white p-5 sm:grid-cols-4">
              {[
                ['Size', answers[0]],
                ['Sleep position', answers[1]],
                ['Firmness', answers[2]],
                ['Budget', answers[4]],
              ].map(([label, value]) => (
                <div key={label} className="text-center">
                  <p className="text-xs text-muted uppercase tracking-wider">{label}</p>
                  <p className="mt-1 font-display font-extrabold">{value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
              {picks.map(p => <ProductCard key={p.id} p={p} actions={actions} compact />)}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button className={outline} onClick={() => { setStep(0); setAnswers([]) }}>Start over</button>
              <a href={`#/shop/Mattresses`} className={`${dark}`}>Browse all mattresses <Icon name="arrow" size={16} /></a>
            </div>
          </div>
        )
        : (
          <section className="mx-auto mt-6 max-w-2xl rounded-xl border border-line bg-white p-5 sm:p-8">
            <div className="mb-5 flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-clay">Step {step + 1} of {quizSteps.length}</p>
              <p className="text-sm text-muted">{quizSteps.length - step - 1} left</p>
            </div>
            <progress className="mb-5 h-2 w-full accent-ink" max={quizSteps.length} value={step + 1} aria-label="Quiz progress" />
            <h2 className="mb-4 font-display text-xl font-extrabold">{quizSteps[step].question}</h2>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {quizSteps[step].options.map(option => (
                <button
                  key={option}
                  aria-pressed={answers[step] === option}
                  className={`${answers[step] === option ? 'bg-ink text-white' : 'border border-ink/35 text-ink hover:bg-sand'} inline-flex min-h-11 cursor-pointer items-center justify-start gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors`}
                  onClick={() => setAnswers(prev => Object.assign([...prev], { [step]: option }))}
                >
                  {answers[step] === option && <Icon name="check" size={16} />}
                  {option}
                </button>
              ))}
            </div>
            <div className="mt-6 flex justify-between">
              <button className={outline} disabled={step === 0} onClick={() => setStep(s => s - 1)}>Back</button>
              <button className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-bold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:px-5" disabled={!answers[step]} onClick={() => setStep(s => s + 1)}>
                {step === 4 ? 'See my matches' : 'Next'} <Icon name="arrow" size={17} />
              </button>
            </div>
          </section>
        )
      }
    </main>
  )
}
