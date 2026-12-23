import Document from "@/components/Document";
import Content from "@/content/privacy.mdx";

const title = "개인정보 처리방침";
const sections = {
  scope: "적용 범위와 문의 정보",
  timetable: "시간표 저장과 생성",
  comments: "블로그 댓글과 외부 연결",
  retention: "보유·파기 및 확인 사항",
  rights: "권리 행사와 이전 안내",
};

export const metadata = { title: `${title} · 초안`, alternates: { canonical: "/privacy" } };

export default function Page() {
  return (
    <Document title={title} sections={sections}>
      <Content />
    </Document>
  );
}
