export default function Draft({ title }: { title: string }) {
  return (
    <div className="intro">
      <div className="status"><strong>검토용 초안</strong> 작성일 <time dateTime="2026-12-23">2026. 12. 23.</time></div>
      <h1>{title}</h1>
      <p>아직 시행되지 않은 문서입니다. 검토 과정에서 내용이 달라질 수 있습니다.</p>
    </div>
  );
}
