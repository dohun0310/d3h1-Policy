import type { Metadata } from "next";
import localFont from "next/font/local";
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
      <body>
        <Header />
        <main className="wrap pt-15 lg:pt-16">{children}</main>
        <footer>
          <div className="wrap row">
            <span>© d3h1</span>
            <span>문의 · 김도훈　<a href="mailto:d3h1@d3h1.com">d3h1@d3h1.com</a></span>
          </div>
        </footer>
      </body>
    </html>
  )
}
