import Document from "@/components/Document";
import Content from "@/content/terms.mdx";

const title = "이용약관";
const sections = {
  scope: "목적과 적용 범위",
  services: "서비스별 이용 기준",
  content: "콘텐츠와 이용자 권리",
  limits: "이용 제한과 서비스 중단",
  changes: "변경과 분쟁 해결",
};

export const metadata = { title: `${title} · 초안`, alternates: { canonical: "/terms" } };

export default function Page() {
  return (
    <Document title={title} sections={sections}>
      <Content />
    </Document>
  );
}
