import type { Metadata } from "next";
import localFont from "next/font/local";
import { Separator } from "@dohun0310/components/separator";
import Header from "@/components/Header";
import "./globals.css";

const pretendard = localFont({
  src: "../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://policy.d3h1.com"),
  title: { default: "d3h1 Policy", template: "%s | d3h1 Policy" },
  robots: { index: false, follow: false },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="min-h-svh flex flex-col break-keep wrap-anywhere">
        <Header />
        <main className="w-full max-w-331.25 flex-1
          mx-auto px-4 pt-15 pb-12 lg:pt-16 lg:pb-20"
        >
          {children}
        </main>
        <footer>
          <Separator />
          <div className="w-full max-w-331.25 mx-auto px-4 py-6
            flex flex-wrap items-center justify-between gap-2
            text-xs lg:text-sm text-gray-500 dark:text-gray-400"
          >
            <span>© d3h1</span>
            <span>문의 · 김도훈　<a className="underline underline-offset-4 transition-colors duration-300 hover:text-foreground" href="mailto:d3h1@d3h1.com">d3h1@d3h1.com</a></span>
          </div>
        </footer>
      </body>
    </html>
  )
}
