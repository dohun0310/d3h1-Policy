"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@dohun0310/components/logo";
import { Button } from "@dohun0310/components/button";
import { policyButtonProps } from "@/lib/utils/button";

const links = [
  { href: "/privacy", label: "개인정보 처리방침" },
  { href: "/terms", label: "이용약관" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="w-full h-15 lg:h-16 top-0 left-0
      fixed z-20 bg-background
      border-b border-gray-100 dark:border-gray-800"
    >
      <div className="w-full max-w-331.25 h-full
        relative mx-auto px-4
        flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          aria-label="d3h1 정책 홈"
          className="shrink-0"
        >
          <Logo className="h-9" />
        </Link>
        <nav
          aria-label="정책 문서"
          className="flex items-center gap-2"
        >
          {links.map(({ href, label }) => {
            const current = pathname === href;

            return (
              <Button
                key={href}
                asChild
                {...policyButtonProps({
                  size: "medium",
                  variant: current ? "filled" : "linear",
                  className: "whitespace-nowrap",
                })}
              >
                <Link
                  href={href}
                  aria-current={current ? "page" : undefined}
                >
                  {label}
                </Link>
              </Button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
