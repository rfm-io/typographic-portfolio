type ProjectDetail = { label: string; value: string };

export default function ProjectDetails({ details }: { details: ProjectDetail[] }) {
  return (
    <dl>
      {details.map(({ label, value }) => (
        <div key={label} data-scroll-text className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 border-b border-border py-3 first:pt-0">
          <dt className="text-muted">{label}</dt>
          <dd className="min-w-0">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
