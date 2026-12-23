import Document from "@/components/Document";
import Content from "@/content/privacy.mdx";

const title = "개인정보 처리방침";
const sections = {
  items: "1. 처리 목적, 항목과 보유 기간",
  destruction: "2. 파기 절차와 방법",
  provision: "3. 제3자 제공",
  outsourcing: "4. 처리업무의 위탁",
  transfer: "5. 국외 이전",
  external: "6. 외부 서비스와의 연결",
  safety: "7. 안전성 확보 조치",
  devices: "8. 자동 수집 장치",
  rights: "9. 정보주체의 권리와 행사 방법",
  officer: "10. 개인정보 보호 담당자",
  remedy: "11. 권익침해 구제 방법",
  changes: "12. 처리방침의 변경",
};

export const metadata = { title, alternates: { canonical: "/privacy" } };

export default function Page() {
  return (
    <Document title={title} sections={sections}>
      <Content />
    </Document>
  );
}
