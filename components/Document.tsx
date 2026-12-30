import Intro from "./Intro";
import TableOfContents from "./TableOfContents";

// content/*.mdx 본문은 제목을 JSX(<h2 id>)로 직접 쓰므로, 블로그 글의 MDX 글자 크기와 간격을 article 하위 요소에 건다.
const articleStyles = `min-w-0 lg:col-start-1 lg:row-start-1
  [&_h2]:mt-12 lg:[&_h2]:mt-14 [&_h2]:scroll-mt-20
  [&_h2]:text-xl lg:[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight
  [&>:first-child]:mt-0
  [&_p]:mt-4 [&_p]:text-base/[1.8]
  [&_strong]:font-bold
  [&_a]:text-purple-600 dark:[&_a]:text-purple-400 [&_a]:underline [&_a]:underline-offset-4
  [&_a]:decoration-purple-300 dark:[&_a]:decoration-purple-700 [&_a:hover]:decoration-current
  [&_ul]:mt-4 [&_ul]:ml-5 [&_ul]:list-disc
  [&_li>ul]:mt-1 [&_li>ul]:mb-2
  [&_ol]:mt-4 [&_ol]:ml-5 [&_ol]:list-decimal
  [&_li]:my-1 [&_li]:text-base/[1.8]`;

export default function Document({ title, sections, children }: {
  title: string;
  sections: Record<string, string>;
  children: React.ReactNode;
}) {
  return (
    <>
      <Intro title={title} showEffectiveDate />
      <div className="border-t border-gray-100 dark:border-gray-800 pt-8 lg:pt-10
        flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_12.5rem] lg:gap-12"
      >
        <aside className="border-b border-gray-100 dark:border-gray-800 pb-8
          lg:col-start-2 lg:row-start-1 lg:border-b-0 lg:pb-0"
        >
          <div className="lg:sticky lg:top-26 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">
            <TableOfContents sections={sections} />
          </div>
        </aside>
        <article className={articleStyles}>{children}</article>
      </div>
    </>
  );
}
