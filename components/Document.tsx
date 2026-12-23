import Draft from "./Draft";

export default function Document({ title, sections, children }: {
  title: string;
  sections: Record<string, string>;
  children: React.ReactNode;
}) {
  return (
    <>
      <Draft title={title} />
      <div className="document">
        <nav aria-label="목차">
          <strong>목차</strong>
          {Object.entries(sections).map(([id, label], index) => (
            <a key={id} href={`#${id}`}>{index + 1}. {label}</a>
          ))}
        </nav>
        <article>{children}</article>
      </div>
    </>
  );
}
