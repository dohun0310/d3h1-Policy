import type { Metadata } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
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
        <main className="w-full max-w-256 flex-1
          mx-auto px-5 pt-24 pb-20 lg:pt-32 lg:pb-28"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
