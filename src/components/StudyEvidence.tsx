import { useState } from 'react'
import type { Step } from '../data/studies'

export function Architecture({ steps }: { steps: Step[] }) {
  const [selected, setSelected] = useState(0)
  return (
    <section aria-label="Interactive architecture">
      <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.name}>
            <button
              type="button"
              aria-pressed={index === selected}
              aria-controls="architecture-note"
              onClick={() => setSelected(index)}
              className="flex h-full w-full items-baseline gap-3 bg-bg p-4 text-left hover:text-accent aria-pressed:bg-accent aria-pressed:text-accent-fg"
            >
              <span aria-hidden="true" className="font-mono text-xs">{String(index + 1).padStart(2, '0')}</span>
              <span>{step.name}</span>
            </button>
          </li>
        ))}
      </ol>
      <div id="architecture-note" aria-live="polite" className="mt-5 max-w-2xl border-l-2 border-accent pl-4">
        <h3 className="text-lg font-semibold">{steps[selected].name}</h3>
        <p className="mt-2 text-muted">{steps[selected].note}</p>
      </div>
    </section>
  )
}

export function ScalingExample() {
  const [value, setValue] = useState(7)
  return (
    <div className="border border-line bg-card p-5">
      <h2 className="vf text-[32px]">Compare feature scaling methods</h2>
      <p className="my-3 text-muted">Illustrative values: 1, 3, 5, 7, 9. Mean: 5. Population standard deviation: 2.83.</p>
      <label htmlFor="sample">Input value: <strong>{value}</strong></label>
      <input id="sample" className="my-3 block w-full accent-accent" type="range" min="1" max="9" value={value} onChange={(event) => setValue(Number(event.target.value))} />
      <dl className="grid gap-3">
        <div>
          <dt>Min-max normalization <code className="text-sm">(x − min) / (max − min)</code></dt>
          <dd><output htmlFor="sample">{((value - 1) / 8).toFixed(3)}</output></dd>
        </div>
        <div>
          <dt>Standardization <code className="text-sm">(x − μ) / σ</code></dt>
          <dd><output htmlFor="sample">{((value - 5) / Math.sqrt(8)).toFixed(3)}</output></dd>
        </div>
      </dl>
    </div>
  )
}
