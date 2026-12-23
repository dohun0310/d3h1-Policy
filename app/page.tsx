import Link from "next/link";
import Draft from "@/components/Draft";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Draft title="d3h1 서비스 정책" />
      <div className="cards">
        <Link href="/privacy">
          <span>01　Privacy</span>
          <h2>개인정보 처리방침</h2>
          <p>시간표 저장, 블로그 댓글 등 기능별 정보 처리와 권리 행사 방법을 확인하세요.</p>
        </Link>
        <Link href="/terms">
          <span>02　Terms</span>
          <h2>이용약관</h2>
          <p>서비스 이용 시 지켜야 할 사항과 콘텐츠 사용 기준, 서비스별 유의점을 확인하세요.</p>
        </Link>
      </div>
      <Link className="archive" href="/privacy/2023">이전 개인정보 처리방침 원문 · 2023. 01. 01.</Link>
    </>
  );
}
