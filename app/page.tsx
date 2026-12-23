import Link from "next/link";
import { Card } from "@dohun0310/components/card";
import Intro from "@/components/Intro";

export const metadata = { alternates: { canonical: "/" } };

const documents = [
  {
    href: "/privacy",
    label: "01　Privacy",
    title: "개인정보 처리방침",
    description: "시간표 저장, 블로그 댓글 등 기능별 정보 처리와 권리 행사 방법을 확인하세요.",
  },
  {
    href: "/terms",
    label: "02　Terms",
    title: "이용약관",
    description: "서비스 이용 시 지켜야 할 사항과 콘텐츠 사용 기준, 서비스별 유의점을 확인하세요.",
  },
];

export default function Home() {
  return (
    <>
      <Intro
        title="d3h1 서비스 정책"
        description="d3h1이 운영하는 서비스의 개인정보 처리방침과 이용약관을 확인할 수 있습니다."
      />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:gap-4">
        {documents.map(({ href, label, title, description }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-xl"
          >
            <Card className="h-full gap-2 p-5 lg:p-6 rounded-xl
              bg-background transition-colors duration-300
              group-hover:bg-foreground/5"
            >
              <span className="flex items-center justify-between
                text-xs lg:text-sm text-gray-500 dark:text-gray-400"
              >
                {label}
                <span aria-hidden="true" className="text-base lg:text-lg text-foreground">→</span>
              </span>
              <h2 className="text-lg lg:text-xl font-bold">{title}</h2>
              <p className="text-sm lg:text-base text-gray-500 dark:text-gray-400">{description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
