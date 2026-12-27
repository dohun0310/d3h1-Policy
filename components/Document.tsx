import { Separator } from "@dohun0310/components/separator";
import Intro from "./Intro";

// content/*.mdx 본문은 제목을 JSX(<h2 id>)로 직접 쓰므로, 블로그 글의 MDX 글자 크기와 간격을 article 하위 요소에 건다.
const articleStyles = `w-full max-w-217.5
  [&_h2]:mt-10 [&_h2]:scroll-mt-20
  [&_h2]:text-xl lg:[&_h2]:text-2xl [&_h2]:font-bold
  [&_h2:first-child]:mt-0
  [&_p]:mt-4 [&_p]:text-sm lg:[&_p]:text-base
  [&_strong]:font-bold
  [&_a]:text-purple-600 dark:[&_a]:text-purple-300 [&_a:hover]:underline
  [&_ul]:mt-4 [&_ul]:ml-5 [&_ul]:list-disc
  [&_li>ul]:mt-1 [&_li>ul]:mb-2
  [&_ol]:mt-4 [&_ol]:ml-5 [&_ol]:list-decimal
  [&_li]:my-1 [&_li]:text-sm lg:[&_li]:text-base`;

export default function Document({ title, sections, children }: {
  title: string;
  sections: Record<string, string>;
  children: React.ReactNode;
}) {
  return (
    <>
      <Intro title={title} showEffectiveDate />
      <Separator />
      <div className="pt-6 lg:pt-10
        flex flex-col gap-6
        lg:grid lg:grid-cols-[240px_1fr] lg:gap-12"
      >
        <nav
          aria-label="목차"
          className="flex flex-col gap-1
          text-sm lg:text-base
          static lg:sticky lg:top-24 lg:self-start"
        >
          <strong className="mb-1 font-bold">목차</strong>
          {Object.entries(sections).map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="py-1 text-gray-500 dark:text-gray-400
                transition-colors duration-300 hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </nav>
        <Separator className="lg:hidden" />
        <article className={articleStyles}>{children}</article>
      </div>
    </>
  );
}
