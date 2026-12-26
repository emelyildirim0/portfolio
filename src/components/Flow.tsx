/** The steps a project covers, drawn as points on one line. */
export function Flow({ steps, label }: { steps: string[]; label: string }) {
  return (
    <div className="flow-box">
      <ol className="flow" aria-label={label}>
        {steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
    </div>
  );
}
