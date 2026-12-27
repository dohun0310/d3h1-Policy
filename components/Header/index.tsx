import Link from "next/link";
import { Logo } from "@dohun0310/components/logo";

export default function Header() {
  return (
    <header className="w-full h-15 lg:h-16 top-0 left-0
      fixed z-20 bg-background
      border-b border-gray-100 dark:border-gray-800"
    >
      <div className="w-full max-w-331.25 h-full
        relative mx-auto px-4
        flex items-center"
      >
        <Link
          href="/"
          aria-label="d3h1 정책 홈"
          className="shrink-0"
        >
          <Logo className="h-9" />
        </Link>
      </div>
    </header>
  );
}
