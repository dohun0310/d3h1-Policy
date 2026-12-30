import { effectiveDate, effectiveDateLabel } from "@/lib/data/policy";

export default function Intro({ title, description, showEffectiveDate = false }: {
  title: string;
  description?: string;
  showEffectiveDate?: boolean;
}) {
  return (
    <div className="pb-8 lg:pb-10">
      {showEffectiveDate && (
        <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
          시행일 <time dateTime={effectiveDate}>{effectiveDateLabel}</time>
        </p>
      )}
      <h1 className="text-[1.75rem]/snug lg:text-4xl/snug font-bold tracking-tight">{title}</h1>
      {description && (
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          {description}
        </p>
      )}
    </div>
  );
}
