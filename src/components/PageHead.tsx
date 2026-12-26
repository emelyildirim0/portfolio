export function PageHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="page-head">
      <h1>{title}</h1>
      {lead && <p className="intro">{lead}</p>}
    </header>
  );
}
