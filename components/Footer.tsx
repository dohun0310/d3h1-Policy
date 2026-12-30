import Link from "next/link";

const documents = [
  { href: "/terms", label: "이용약관" },
  { href: "/privacy", label: "개인정보 처리방침" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 dark:border-gray-800">
      <div className="w-full max-w-256 mx-auto px-5 py-6
        flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between
        text-sm text-gray-500 dark:text-gray-400"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-5">
          <p>© d3h1</p>
          <ul className="flex gap-5">
            {documents.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-foreground">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <p>
          문의 및 담당자{" "}
          <a href="mailto:d3h1@d3h1.com" className="underline underline-offset-4 transition-colors hover:text-foreground">
            d3h1@d3h1.com
          </a>
        </p>
      </div>
    </footer>
  );
}
