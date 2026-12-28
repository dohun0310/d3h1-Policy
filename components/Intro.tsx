import { effectiveDate, effectiveDateLabel } from "@/lib/data/policy";

export default function Intro({ title, description, showEffectiveDate = false }: {
  title: string;
  description?: string;
  showEffectiveDate?: boolean;
}) {
  return (
    <div className="pt-10 pb-8 lg:pt-16 lg:pb-12">
      {showEffectiveDate && (
        <p className="mb-4 text-xs lg:text-sm text-gray-500 dark:text-gray-400">
          시행일 <time dateTime={effectiveDate}>{effectiveDateLabel}</time>
        </p>
      )}
      <h1 className="text-[1.75rem]/[1.35] lg:text-[2.25rem]/[1.35] font-bold tracking-[-0.02em]">{title}</h1>
      {description && (
        <p className="mt-3 text-sm lg:text-base text-gray-500 dark:text-gray-400">
          {description}
        </p>
      )}
    </div>
  );
}
