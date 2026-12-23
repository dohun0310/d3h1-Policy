"use client"

import Link from "next/link";
import { Logo } from "@dohun0310/components/logo";

export default function Header() {
  return (
    <header>
      <div className="wrap row">
        <Link className="brand" href="/" aria-label="d3h1 정책 홈">
          <Logo className="h-8" /> Policy
        </Link>
        <nav aria-label="정책 문서">
          <Link href="/privacy">개인정보 처리방침</Link>
          <Link href="/terms">이용약관</Link>
        </nav>
      </div>
    </header>
  );
}
