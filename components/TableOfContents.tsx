"use client";

import { useEffect, useState } from "react";

// 고정 헤더 아래로 이만큼 올라온 제목부터 읽는 중으로 본다. 제목의 scroll-mt보다 조금 커야 한다.
const ACTIVE_OFFSET = 96;

function findActiveId(ids: string[]): string | undefined {
  const { scrollHeight } = document.documentElement;

  // 마지막 조항들은 짧아서 화면 위까지 올라오지 못한다. 끝까지 내렸을 때는 목차에서 고른 조항이나 마지막 조항으로 본다.
  if (scrollHeight > window.innerHeight && window.scrollY + window.innerHeight >= scrollHeight - 1) {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const target = ids.includes(targetId) ? document.getElementById(targetId) : null;
    return target && target.getBoundingClientRect().top >= 0 ? targetId : ids.at(-1);
  }

  return ids.findLast((id) => {
    const element = document.getElementById(id);
    return element && element.getBoundingClientRect().top <= ACTIVE_OFFSET;
  });
}

export default function TableOfContents({ sections }: { sections: Record<string, string> }) {
  const [activeId, setActiveId] = useState<string>();

  useEffect(() => {
    const ids = Object.keys(sections);
    const updateActive = () => setActiveId(findActiveId(ids));

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("hashchange", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("hashchange", updateActive);
    };
  }, [sections]);

  return (
    <nav aria-labelledby="toc-heading" className="text-sm">
      <h2 id="toc-heading" className="font-bold">목차</h2>
      <ul className="mt-3 flex flex-col gap-2.5">
        {Object.entries(sections).map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === activeId ? "location" : undefined}
              className="block text-gray-500 dark:text-gray-400 transition-colors hover:text-foreground
                lg:aria-[current=location]:font-medium
                lg:aria-[current=location]:text-purple-600 lg:dark:aria-[current=location]:text-purple-400"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
