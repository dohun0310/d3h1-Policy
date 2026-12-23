import { Badge } from "@dohun0310/components/badge";

export default function Draft({ title }: { title: string }) {
  return (
    <div className="pt-10 pb-8 lg:pt-16 lg:pb-12">
      <div className="flex flex-wrap items-center gap-2
        text-xs lg:text-sm text-gray-500 dark:text-gray-400"
      >
        <Badge variant="accent" className="lg:text-sm">검토용 초안</Badge>
        <span>작성일 <time dateTime="2026-12-23">2026. 12. 23.</time></span>
      </div>
      <h1 className="mt-4 text-2xl lg:text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-sm lg:text-base text-gray-500 dark:text-gray-400">
        아직 시행되지 않은 문서입니다. 검토 과정에서 내용이 달라질 수 있습니다.
      </p>
    </div>
  );
}
