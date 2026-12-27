import Link from "next/link";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@dohun0310/components/item";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@dohun0310/components/table";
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

function Section({ id, title, children }: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="py-8 lg:py-10
        flex flex-col gap-4
        lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12
        border-t"
    >
      <h2 id={id} className="text-base lg:text-lg font-bold">{title}</h2>
      <div className="w-full max-w-217.5">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Intro
        title="d3h1 서비스 정책"
        description="블로그, 이력서, 신한대학교 시간표 마법사와 이 사이트에 함께 적용됩니다."
      />
      <Section id="documents" title="문서">
        <ItemGroup className="-my-3 lg:-my-4">
          {documents.map(({ href, title, description }) => (
            <div key={href} role="listitem">
              <Item asChild className="[a]:hover:bg-purple-50 dark:[a]:hover:bg-purple-900/50 -mx-3 lg:-mx-4 px-3 lg:px-4 py-3 lg:py-4 gap-x-6 gap-y-1">
                <Link href={href}>
                  <ItemContent className="basis-60">
                    <ItemTitle className="text-lg lg:text-xl font-bold">{title}</ItemTitle>
                    <ItemDescription className="lg:text-base">{description}</ItemDescription>
                  </ItemContent>
                  <span className="text-xs lg:text-sm text-muted-foreground">
                    <time dateTime={effectiveDate}>{effectiveDateLabel}</time> 시행
                  </span>
                </Link>
              </Item>
            </div>
          ))}
        </ItemGroup>
      </Section>
      <Section id="records" title="정보별 보관 기간">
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
                  <Link href={href} className="font-medium underline underline-offset-4 decoration-purple-300 dark:decoration-purple-600 transition-colors duration-300 hover:text-purple-600 dark:hover:text-purple-300">{name}</Link>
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
      </Section>
    </>
  );
}
