import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@dohun0310/components/table";
import HomeBanner from "@/components/HomeBanner";
import Intro from "@/components/Intro";
import { effectiveDate, effectiveDateLabel } from "@/lib/data/policy";

export const metadata = { alternates: { canonical: "/" } };

const documents = [
  {
    href: "/privacy",
    title: "개인정보 처리방침",
    description: "처리하는 개인정보와 보유 기간, 열람과 삭제를 요청하는 방법",
  },
  {
    href: "/terms",
    title: "이용약관",
    description: "서비스 이용 조건, 댓글 관리 기준, 콘텐츠의 저작권",
  },
];

// content/privacy.mdx의 내용을 줄인 표이므로, 처리방침을 고치면 함께 고친다.
const records = [
  {
    href: "/privacy#devices",
    name: "저장한 시간표와 장바구니",
    place: "이용자의 브라우저",
    period: "브라우저 데이터를 지울 때까지 (다른 학기 자료는 먼저 정리될 수 있음)",
  },
  {
    href: "/privacy#items",
    name: "시간표 조합 요청",
    place: "저장하지 않음",
    period: "계산이 끝나면 즉시 파기",
  },
  {
    href: "/privacy#external",
    name: "블로그 댓글",
    place: "GitHub",
    period: "작성자나 운영자가 삭제할 때까지",
  },
  {
    href: "/privacy#items",
    name: "문의 이메일",
    place: "iCloud 메일",
    period: "문의 처리를 마친 날부터 1년",
  },
  {
    href: "/privacy#items",
    name: "접속 기록",
    place: "서비스 서버",
    period: "최대 15일",
  },
];

export default function Home() {
  return (
    <>
      <HomeBanner />
      <Intro
        title="d3h1 서비스 정책"
        description="신한대학교 시간표 마법사, 블로그, 이력서와 이 사이트에 함께 적용됩니다."
      />
      <ul className="border-y border-gray-100 dark:border-gray-800
        divide-y divide-gray-100 dark:divide-gray-800"
      >
        {documents.map(({ href, title, description }) => (
          <li key={href}>
            <Link
              href={href}
              className="group py-5 lg:py-6 flex flex-col gap-1.5
                sm:flex-row sm:items-center sm:justify-between sm:gap-8"
            >
              <span className="flex flex-col gap-1">
                <span className="text-lg lg:text-xl font-bold transition-colors
                  group-hover:text-purple-600 dark:group-hover:text-purple-400"
                >
                  {title}
                </span>
                <span className="text-gray-500 dark:text-gray-400">{description}</span>
              </span>
              <span className="shrink-0 text-sm text-gray-500 dark:text-gray-400">
                <time dateTime={effectiveDate}>{effectiveDateLabel}</time> 시행
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <section aria-labelledby="records" className="mt-14 lg:mt-18">
        <h2 id="records" className="mb-5 text-xl lg:text-2xl font-bold">정보별 보관 기간</h2>
        <Table className="lg:text-base">
          <TableHeader className="bg-transparent">
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-auto pt-0 pb-3 pl-0 font-normal text-muted-foreground">정보</TableHead>
              <TableHead className="h-auto pt-0 pb-3 font-normal text-muted-foreground">보관하는 곳</TableHead>
              <TableHead className="h-auto pt-0 pb-3 pr-0 font-normal text-muted-foreground">보관 기간</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map(({ href, name, place, period }) => (
              <TableRow key={name} className="hover:bg-transparent">
                <TableCell className="py-3 pl-0 align-top whitespace-normal">
                  <Link href={href} className="font-medium underline underline-offset-4 decoration-purple-300 dark:decoration-purple-700 transition-colors hover:text-purple-600 dark:hover:text-purple-400">{name}</Link>
                </TableCell>
                <TableCell className="py-3 align-top whitespace-normal">{place}</TableCell>
                <TableCell className="py-3 pr-0 align-top whitespace-normal">{period}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="mt-4 text-sm text-muted-foreground">
          쿠키를 사용하지 않으며, 이용 행태 분석이나 광고를 위한 정보도 수집하지 않습니다.
        </p>
      </section>
    </>
  );
}
