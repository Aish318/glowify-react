const labels = ['Cart', 'Details', 'Confirm']

export default function Steps({ active }) {
  return (
    <ol className="steps">
      {labels.map((l, i) => (
        <li key={l} className={i <= active ? 'done' : ''}>
          <span className="step-num">{i + 1}</span>
          <span className="step-label">{l}</span>
          {i < labels.length - 1 && <span className={`step-line ${i < active ? 'done' : ''}`} />}
        </li>
      ))}
    </ol>
  )
}
